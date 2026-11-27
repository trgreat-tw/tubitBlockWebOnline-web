(() => {
  const root = document.documentElement;
  const editor = document.getElementById('app');
  if (!editor || !root.hasAttribute('data-tubit-mobile')) return;

  const folded = 'data-tubit-panels-folded';
  const hidePanel = '[class*="hardware-header_stage-hide-group_"] [role="button"]';
  const showPanel = '[class*="hardware-header_stage-size-toggle-group_"] [role="button"]';
  root.setAttribute(folded,'');

  editor.addEventListener('click',event=>{
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(hidePanel)) {
      // Keep the code editor mounted so the compile command can still read its model.
      event.stopPropagation();
      root.setAttribute(folded,'');
    } else if (event.target.closest(showPanel)) {
      root.removeAttribute(folded);
    }
  },true);
})();
