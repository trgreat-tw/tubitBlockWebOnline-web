const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
const source = require('./load-native.cjs')();
function nativeFunction(name) {
  const start = source.indexOf(`${name}=function`);
  assert.ok(start >= 0, name);
  const body = source.indexOf('{', start);
  let depth = 1, quote = null, i = body + 1;
  for (; depth && i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (c === '\\') i++;
      else if (c === quote) quote = null;
    } else if (c === '"' || c === "'") quote = c;
    else if (c === '{') depth++;
    else if (c === '}') depth--;
  }
  return `${name}=${source.slice(start + name.length + 1, i)};`;
}
class Element {
  constructor(svg, editable = false) { this.svg = svg; this.editable = editable; }
  closest(selector) {
    if (selector.includes('svg.blocklySvg') || selector.includes('svg.blocklyFlyout')) return this.svg;
    return this.editable ? this : null;
  }
}
const listeners = new Map();
const document = {
  documentElement: {hasAttribute: () => true, setAttribute() {}},
  getElementById: () => ({addEventListener() {}}),
  addEventListener(type, fn, options) {
    const list = listeners.get(type) || [];
    list.push({fn, capture: !!options?.capture, passive: options?.passive}); listeners.set(type, list);
  },
  removeEventListener(type, fn, capture) {
    listeners.set(type, (listeners.get(type) || []).filter(listener =>
      listener.fn !== fn || listener.capture !== !!capture));
  }
};
let focused;
let created = 0, moves = 0, ends = 0, canceledBeforeMove = 0;
const registry = {};
function Coordinate(x, y) { this.x = x; this.y = y; }
Coordinate.difference = (a, b) => new Coordinate(a.x - b.x, a.y - b.y);
Coordinate.magnitude = p => Math.hypot(p.x, p.y);
const Blockly = {
  DRAG_RADIUS: 3, FLYOUT_DRAG_RADIUS: 10,
  WorkspaceSvg: function() {}, Gesture: function() {},
  Touch: {touchIdentifier_: null, clearTouchIdentifier() { this.touchIdentifier_ = null; }},
  Tooltip: {block() {}, unblock() {}}, BlockAnimations: {disconnectUiStop() {}},
  utils: {isTargetInput: () => false, isRightButton: () => false},
  scratchBlocksUtils: {isShadowArgumentReporter: () => false},
  Events: {getGroup: () => null, setGroup() {}}, hideChaff() {}, longStart_() {}, longStop_() {},
  BlockDragger: class {
    startBlockDrag() {}
    dragBlock(event, delta) { moves++; this.last = {x: delta.x, y: delta.y}; return false; }
    endBlockDrag() { ends++; }
    dispose() {}
  }
};
const context = vm.createContext({Math, console, Blockly,
  goog: {asserts: {assert}, math: {Coordinate},
    string: {caseInsensitiveEquals: (a, b) => a.toLowerCase() === b.toLowerCase()}}});
for (const name of ['Blockly.Gesture', 'Blockly.WorkspaceSvg.prototype.getGesture',
  'Blockly.Gesture.prototype.dispose', 'Blockly.Gesture.prototype.cancel',
  'Blockly.Gesture.prototype.hasStarted', 'Blockly.Gesture.prototype.handleBlockStart',
  'Blockly.Gesture.prototype.handleWsStart', 'Blockly.Gesture.prototype.handleFlyoutStart',
  'Blockly.Gesture.prototype.setStartBlock', 'Blockly.Gesture.prototype.setTargetBlock_', 'Blockly.Gesture.prototype.setStartWorkspace_',
  'Blockly.Gesture.prototype.setStartFlyout_', 'Blockly.Gesture.prototype.doStart',
  'Blockly.Gesture.prototype.bindMouseEvents', 'Blockly.Gesture.prototype.handleMove',
  'Blockly.Gesture.prototype.handleUp', 'Blockly.Gesture.prototype.updateFromEvent_',
  'Blockly.Gesture.prototype.updateDragDelta_', 'Blockly.Gesture.prototype.updateIsDragging_',
  'Blockly.Gesture.prototype.updateIsDraggingBubble_', 'Blockly.Gesture.prototype.updateIsDraggingBlock_',
  'Blockly.Gesture.prototype.updateIsDraggingWorkspace_', 'Blockly.Gesture.prototype.updateIsDraggingFromFlyout_',
  'Blockly.Gesture.prototype.startDraggingBlock_', 'Blockly.unbindEvent_']) {
  vm.runInContext(nativeFunction(name), context);
}
function newWorkspace(name, shown) {
  const mainSvg = {isConnected: true, getBoundingClientRect: () => ({width: shown ? 600 : 0, height: shown ? 280 : 0})};
  const flyoutSvg = {};
  const host = {contains: element => element.svg === mainSvg || element.svg === flyoutSvg};
  const workspace = {
    options: {}, constructor: {superClass_: {constructor: {WorkspaceDB_: registry}}},
    getGesture: Blockly.WorkspaceSvg.prototype.getGesture,
    getParentSvg: () => mainSvg, getInjectionDiv: () => host,
    clearGesture() { this.currentGesture_ = null; },
    cancelCurrentGesture() { this.currentGesture_?.cancel(); },
    updateScreenCalculationsIfScrolled() {},
    markFocused() { focused = workspace; },
    getFlyout: () => flyout
  };
  const flyoutWorkspace = {getGesture: workspace.getGesture.bind(workspace),
    updateScreenCalculationsIfScrolled() {}, markFocused() { focused = workspace; }};
  const block = () => ({disabled: false, select() {}, isMovable: () => true, isShadow: () => false,
    getRootBlock() { return this; }, getParent: () => null});
  const paletteBlock = block();
  const flyout = {
    targetWorkspace_: workspace, getWorkspace: () => flyoutWorkspace,
    isScrollable: () => true, isDragTowardWorkspace: p => p.x > Math.abs(p.y),
    createBlock() { created++; return block(); }
  };
  registry[name] = workspace;
  return {workspace, mainSvg, flyoutSvg, flyoutWorkspace, flyout, paletteBlock};
}
const hiddenScratch = newWorkspace('scratch', false);
const hardware = newWorkspace('hardware', true);
focused = hiddenScratch.workspace;
const originalBind = Blockly.Gesture.prototype.bindMouseEvents;
vm.runInNewContext(fs.readFileSync(process.argv[2] || (process.env.TUBIT_TOUCH_ADAPTER || require('path').resolve(__dirname, '../../www/web-flasher/mobile-20261206/mobile-touch.js')), 'utf8'), {
  Math, console, Element, document,
  window: {Blockly: {getMainWorkspace: () => focused}, addEventListener() {}},
  matchMedia: () => ({matches: true}), setInterval() {}
});
function touch(type, changed, touches = changed, target = new Element(hardware.flyoutSvg)) {
  const e = {type, target, touches: touches.map(t => ({...t, target})),
    changedTouches: changed.map(t => ({...t, target})), cancelable: true,
    preventDefault() { this.prevented = true; }, stopPropagation() { this.propagationStopped = true; },
    stopImmediatePropagation() { this.stopped = true; }};
  for (const listener of [...(listeners.get(type) || [])].filter(l => l.capture)) {
    listener.fn(e); if (e.stopped) return e;
  }
  if (type === 'touchstart') {
    const t = e.changedTouches[0];
    // Same identifier gate as native Blockly's binding, before block handlers.
    if (Blockly.Touch.touchIdentifier_ !== null && Blockly.Touch.touchIdentifier_ !== t.identifier) return e;
    Blockly.Touch.touchIdentifier_ = t.identifier;
    const normalized = {type, target, changedTouches: [t], clientX: t.clientX, clientY: t.clientY,
      preventDefault: () => e.preventDefault(), stopPropagation: () => e.stopPropagation()};
    if (target.svg === hardware.mainSvg) {
      const gesture = hardware.workspace.getGesture(normalized);
      gesture.handleBlockStart(normalized, hardware.paletteBlock);
      gesture.handleWsStart(normalized, hardware.workspace);
    } else {
      const gesture = hardware.flyoutWorkspace.getGesture(normalized);
      gesture.handleBlockStart(normalized, hardware.paletteBlock);
      gesture.handleFlyoutStart(normalized, hardware.flyout);
    }
  }
  for (const listener of [...(listeners.get(type) || [])].filter(l => !l.capture)) {
    listener.fn(e); if (e.stopped) break;
  }
  return e;
}
const finger = (identifier, clientX, clientY = 100) => ({identifier, clientX, clientY});
// Reproduce a new hardware canvas while getMainWorkspace still points to Scratch.
Blockly.Touch.touchIdentifier_ = 'old-finger';
touch('touchstart', [finger(41, 100)]);
assert.equal(focused, hardware.workspace, 'new hardware workspace must receive the first touch');
assert.ok(hardware.workspace.currentGesture_.hasStarted());
assert.equal(hardware.workspace.currentGesture_.tubitTouchPrepared_, true, 'cached flyout route is patched');
const movesBound = (listeners.get('touchmove') || []).filter(l => !l.capture);
assert.equal(movesBound.length, 1);
assert.equal(movesBound[0].passive, false, 'document drag listener explicitly prevents passive fallback');
touch('touchmove', [finger(41, 102, 112)]);
assert.equal(created, 0, 'first vertical jitter does not create or lock a block');
touch('touchmove', [finger(41, 180, 115)]);
assert.equal(created, 1, 'finger movement creates a hardware block');
assert.ok(moves > 0, 'native BlockDragger receives touch movement');
touch('touchend', [finger(41, 180, 115)], []);
assert.equal(ends, 1);
assert.equal(hardware.workspace.currentGesture_, null);
assert.equal(Blockly.Touch.touchIdentifier_, null);
assert.equal((listeners.get('touchmove') || []).filter(l => !l.capture).length, 0, 'native disposal removes explicit listeners');
// Cancel before movement must not behave as a click that creates a palette block.
touch('touchstart', [finger(42, 100)]);
touch('touchcancel', [finger(42, 100)], []);
assert.equal(created, 1);
assert.equal(hardware.workspace.currentGesture_, null);
assert.equal((listeners.get('touchend') || []).filter(l => !l.capture).length, 0);
// Fresh touch recovers even if the previous browser touchend never arrived.
touch('touchstart', [finger(43, 100)]);
touch('touchstart', [finger(44, 100)]);
assert.equal(Blockly.Touch.touchIdentifier_, 44);
touch('touchmove', [finger(44, 190)]); touch('touchend', [finger(44, 190)], []);
assert.equal(created, 2);
assert.equal(ends, 2);
const existingBlockTarget = new Element(hardware.mainSvg);
touch('touchstart', [finger(45, 200)], [finger(45, 200)], existingBlockTarget);
touch('touchmove', [finger(45, 250)], [finger(45, 250)], existingBlockTarget);
touch('touchend', [finger(45, 250)], [], existingBlockTarget);
assert.equal(created, 2, 'moving an existing workspace block does not duplicate it');
assert.equal(ends, 3, 'existing hardware block receives native move and drop');
const mouseGesture = hardware.workspace.getGesture({type: 'mousedown'});
assert.equal(mouseGesture.bindMouseEvents, originalBind, 'mouse routing remains native'); mouseGesture.dispose();
console.log('PASS: native hardware touch start/move/drop, stale focus and touch ID recovery, cached flyout routing, non-passive listeners, cancellation, listener disposal and unchanged mouse binding');
