# Mobile touch regressions

From the repository root, run:

```sh
node tests/mobile-touch/check-touch.cjs
node tests/mobile-touch/check-board-touch.cjs
node tests/mobile-touch/check-pinch.cjs
```

The tests extract the native Blockly source from the deployed webpack bundle, run the relevant native gesture/zoom functions with rendering stubs, and exercise the mobile adapter. They cover control-board touch routing, cancellation/cleanup, stale focus and touch identifiers, and anchored two-finger zoom. These tests do not replace real-device touch testing.
