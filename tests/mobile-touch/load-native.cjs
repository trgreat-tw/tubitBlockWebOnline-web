const fs = require('fs');
const path = require('path');
const vm = require('vm');
let cached;
module.exports = () => {
  if (cached) return cached;
  const bundlePath = process.env.TUBIT_NATIVE_BUNDLE || path.resolve(__dirname,
    '../../www/15.bundle.ota-compile-2-copy-all.js');
  const bundle = fs.readFileSync(bundlePath, 'utf8');
  const marker = bundle.indexOf('Blockly.Gesture.prototype.handleMove=');
  if (marker < 0) throw new Error('Native gesture module not found in deployed bundle');
  const moduleStart = bundle.lastIndexOf('},function(module,', marker);
  const start = bundle.indexOf('eval(', moduleStart) + 5;
  const quote = bundle[start];
  if (quote !== '"' && quote !== "'") throw new Error('Expected a quoted development module');
  let end = start + 1;
  for (; end < bundle.length; end++) {
    if (bundle[end] === '\\') end++;
    else if (bundle[end] === quote) break;
  }
  // Decode only the literal source string; do not execute the application bundle.
  cached = vm.runInNewContext(bundle.slice(start, end + 1));
  if (!cached.includes('Blockly.Gesture.prototype.handleMove=')) throw new Error('Unexpected module contents');
  return cached;
};
