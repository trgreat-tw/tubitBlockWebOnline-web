const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
const source = require('./load-native.cjs')();
const nativeUpdate = source.match(/Blockly\.Gesture\.prototype\.updateDragDelta_=(function\(a\)\{[^\n]+?\});/)[1];
const context = {
  Math,
  Blockly: {DRAG_RADIUS: 3, FLYOUT_DRAG_RADIUS: 10},
  goog: {math: {Coordinate: {
    difference: (a, b) => ({x: a.x - b.x, y: a.y - b.y}),
    magnitude: p => Math.hypot(p.x, p.y)
  }}}
};
const update = vm.runInNewContext(`(${nativeUpdate})`, context);
let listeners = {};
let tick;
let gesture;
const workspace = {getGesture: () => gesture};
const app = {addEventListener: (name, fn, options) => { listeners[name] = {fn, options}; }};
const sandbox = {
  document: {documentElement: {hasAttribute: () => true, setAttribute: () => {}}, getElementById: () => app,
    addEventListener: () => {}},
  window: {Blockly: {getMainWorkspace: () => workspace}, addEventListener: () => {}},
  setInterval: fn => { tick = fn; },
  matchMedia: () => ({matches: true}), Element: class {}, WeakSet
};
vm.runInNewContext(fs.readFileSync((process.env.TUBIT_TOUCH_ADAPTER || require('path').resolve(__dirname, '../../www/web-flasher/mobile-20261206/mobile-touch.js')), 'utf8'), sandbox);
function fresh(type = 'touchstart') {
  gesture = {
    updateDragDelta_: update, mouseDownXY_: {x: 0, y: 0},
    currentDragDeltaXY_: {x: 0, y: 0}, hasExceededDragRadius_: false,
    targetBlock_: {disabled: false},
    flyout_: {isScrollable: () => true,
      isDragTowardWorkspace: p => p.x > 0 && Math.abs(Math.atan2(p.y, p.x)) < Math.PI / 3}
  };
  workspace.getGesture({type});
  return gesture;
}
let g = fresh();
assert.equal(g.updateDragDelta_({x: 2, y: 12}), false, 'initial vertical jitter must wait');
assert.equal(g.hasExceededDragRadius_, false);
assert.equal(g.updateDragDelta_({x: 20, y: 13}), true, 'turn toward workspace must start native dragging');
assert.equal(g.hasExceededDragRadius_, true);
g = fresh();
assert.equal(g.updateDragDelta_({x: 1, y: 20}), true, 'intentional vertical scrolling must still start');
g = fresh('mousedown');
assert.equal(g.updateDragDelta_, update, 'mouse gesture must be unchanged');
assert.equal(g.updateDragDelta_({x: 2, y: 12}), true);
g = fresh(); g.flyout_ = null;
assert.equal(g.updateDragDelta_({x: 4, y: 0}), true, 'existing workspace block sensitivity stays native');
g = fresh(); g.flyout_.isScrollable = () => false;
assert.equal(g.updateDragDelta_({x: 2, y: 12}), true, 'non-scrollable flyout stays native');
assert.equal(listeners.touchmove.options.passive, false);
const wrapped = workspace.getGesture; tick();
assert.equal(workspace.getGesture, wrapped, 'installation must be idempotent');
console.log('PASS: touch jitter, drag direction, vertical scrolling, mouse, workspace blocks, non-scrollable flyout, non-passive handler, idempotence');
