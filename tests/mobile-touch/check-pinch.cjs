const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
const native = require('./load-native.cjs')();
const start = native.indexOf('Blockly.WorkspaceSvg.prototype.zoom=function');
const end = native.indexOf(';Blockly.WorkspaceSvg.prototype.zoomCenter', start);
const nativeZoom = native.slice(start + 'Blockly.WorkspaceSvg.prototype.zoom='.length, end);
const zoom = vm.runInNewContext(`(${nativeZoom})`, {
  Math, Blockly: {WidgetDiv: {hide() {}}, DropDownDiv: {hideWithoutAnimation() {}}}
});
class Matrix {
  constructor(a = 1, d = 1, e = 0, f = 0) { Object.assign(this, {a, d, e, f}); }
  inverse() { return new Matrix(1 / this.a, 1 / this.d, -this.e / this.a, -this.f / this.d); }
  translate(x, y) { return new Matrix(this.a, this.d, this.e + x * this.a, this.f + y * this.d); }
  scale(s) { return new Matrix(this.a * s, this.d * s, this.e, this.f); }
}
function point(x = 0, y = 0) {
  return {x, y, matrixTransform(m) { return point(this.x * m.a + m.e, this.y * m.d + m.f); }};
}
class Element {
  constructor(svg, editable = false) { this.svg = svg; this.editable = editable; }
  closest(selector) { return selector === 'svg.blocklySvg' ? this.svg : this.editable ? this : null; }
}
const handlers = {};
const windowHandlers = {};
let frameId = 0;
const frames = new Map();
let landscape = true;
const svg = {
  isConnected: true, createSVGPoint: () => point(),
  getScreenCTM: () => new Matrix(1, 1, 100, 50)
};
let cancelCount = 0;
let zoomCalls = 0;
let workspace;
function makeWorkspace() {
  return {
    scale: 1, scrollX: 0, scrollY: 0, scrollbar: {},
    options: {zoomOptions: {minScale: 0.25, maxScale: 4, scaleSpeed: 1.2}},
    getParentSvg: () => svg, getMetrics: () => ({absoluteLeft: 0, absoluteTop: 0}),
    getCanvas() { return {getCTM: () => new Matrix(this.scale, this.scale, this.scrollX, this.scrollY)}; },
    setScale(value) { this.scale = value; },
    zoom(...args) { zoomCalls++; return zoom.apply(this, args); },
    cancelCurrentGesture() { cancelCount++; }, getGesture: () => null
  };
}
workspace = makeWorkspace();
vm.runInNewContext(fs.readFileSync((process.env.TUBIT_TOUCH_ADAPTER || require('path').resolve(__dirname, '../../www/web-flasher/mobile-20261206/mobile-touch.js')), 'utf8'), {
  Math, Element, WeakSet, Array,
  document: {
    documentElement: {hasAttribute: () => true, setAttribute() {}},
    getElementById: () => ({addEventListener() {}}),
    addEventListener(type, fn, options) { handlers[type] = {fn, options}; }
  },
  window: {Blockly: {getMainWorkspace: () => workspace},
    addEventListener(type, fn) { windowHandlers[type] = fn; }},
  matchMedia: () => ({matches: landscape}), setInterval() {},
  requestAnimationFrame(fn) { const id = ++frameId; frames.set(id, fn); return id; },
  cancelAnimationFrame(id) { frames.delete(id); }
});
function touch(id, x, y = 150, target = new Element(svg)) {
  return {identifier: id, clientX: x, clientY: y, target};
}
function event(type, touches) {
  const e = {type, touches, cancelable: true, prevented: false, stopped: false,
    preventDefault() { this.prevented = true; }, stopImmediatePropagation() { this.stopped = true; }};
  handlers[type].fn(e);
  return e;
}
function frame() { const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(fn => fn()); }
function near(actual, expected, message) { assert.ok(Math.abs(actual - expected) < 1e-8, `${message}: ${actual} != ${expected}`); }
function begin() { return event('touchstart', [touch(1, 200), touch(2, 300)]); }
function endAll() { event('touchend', []); }
assert.equal(event('touchstart', [touch(1, 200)]).stopped, false, 'one-finger drag passes through');
assert.equal(begin().prevented, true);
assert.equal(cancelCount, 1, 'native single drag canceled once at transition');
event('touchmove', [touch(1, 150), touch(2, 350)]); frame();
near(workspace.scale, 2, 'spread doubles native workspace scale');
near(workspace.scrollX + 150 * workspace.scale, 150, 'midpoint x stays fixed');
near(workspace.scrollY + 100 * workspace.scale, 100, 'midpoint y stays fixed');
event('touchmove', [touch(2, 275), touch(1, 225)]); frame();
near(workspace.scale, 0.5, 'pinch contracts and tracks stable touch IDs despite order changes');
event('touchmove', [touch(1, -1000), touch(2, 1000)]); frame();
near(workspace.scale, 4, 'maximum native scale respected');
event('touchmove', [touch(1, 249), touch(2, 251)]); frame();
near(workspace.scale, 0.25, 'minimum native scale respected');
const callsAtLimit = zoomCalls;
event('touchmove', [touch(1, 249.5), touch(2, 250.5)]); frame();
assert.equal(zoomCalls, callsAtLimit, 'no redundant rendering at scale limit');
event('touchmove', [touch(1, 200), touch(2, 300)]);
event('touchend', [touch(1, 200)]);
near(workspace.scale, 1, 'pending last frame flushed before ending');
assert.equal(event('touchmove', [touch(1, 210)]).stopped, true, 'remaining finger cannot drag accidentally');
endAll();
assert.equal(event('touchmove', [touch(1, 210)]).stopped, false, 'single drag restored after all fingers lift');
assert.equal(event('touchstart', [touch(1, 200), touch(2, 300, 150, new Element({}))]).stopped, false, 'cross-panel touches ignored');
assert.equal(event('touchstart', [touch(1, 200), touch(2, 300, 150, new Element(svg, true))]).stopped, false, 'editable fields ignored');
landscape = false; assert.equal(begin().stopped, false, 'portrait ignored'); landscape = true;
begin(); event('touchmove', [touch(1, 150), touch(2, 350)]); event('touchcancel', []); frame();
assert.equal(frames.size, 0, 'canceled touches leave no queued frame');
assert.equal(event('touchstart', [touch(1, 200)]).stopped, false);
begin(); const oldWorkspace = workspace; const oldScale = workspace.scale; workspace = makeWorkspace();
event('touchmove', [touch(1, 150), touch(2, 350)]); frame();
near(oldWorkspace.scale, oldScale, 'replaced workspace is untouched'); endAll();
begin(); event('touchmove', [touch(1, 150), touch(2, 350)]); event('touchmove', [touch(1, 125), touch(2, 375)]);
assert.equal(frames.size, 1, 'touch moves coalesced into one render'); frame(); near(workspace.scale, 2.5, 'latest frame wins');
windowHandlers.resize(); const afterResize = workspace.scale;
event('touchmove', [touch(1, 200), touch(2, 300)]); frame(); near(workspace.scale, afterResize, 'resize ends pinch safely'); endAll();
begin();
assert.equal(event('touchstart', [touch(8, 200)]).stopped, false, 'fresh finger recovers from a missing pinch end');
assert.equal(event('touchmove', [touch(8, 220)]).stopped, false, 'recovered single touch stays available');
begin(); endAll();
for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
  assert.equal(handlers[type].options.capture, true);
  assert.equal(handlers[type].options.passive, false);
}
console.log('PASS: native anchored zoom, spread/contract, touch IDs, scale limits, drag handoff, cleanup, excluded UI, orientation, workspace replacement, frame batching, resize');
