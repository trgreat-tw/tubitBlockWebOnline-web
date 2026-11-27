(() => {
  const ua = navigator.userAgent || '';
  const ipadDesktopMode = /Macintosh|MacIntel/i.test(`${ua} ${navigator.platform}`) && navigator.maxTouchPoints > 1;
  const mobile = navigator.userAgentData?.mobile || ipadDesktopMode ||
    /Android|iPhone|iPad|iPod|Tablet|Windows Phone|Silk/i.test(ua);
  if (!mobile) return;

  const root = document.documentElement;
  const editor = document.getElementById('app');
  const prompt = document.getElementById('tubit-orientation-gate');
  if (!editor || !prompt) return;

  root.setAttribute('data-tubit-mobile','');
  const portrait = window.matchMedia('(orientation: portrait)');
  const update = () => {
    const blocked = portrait.matches;
    root.toggleAttribute('data-tubit-landscape-required',blocked);
    editor.toggleAttribute('inert',blocked);
    prompt.hidden = !blocked;
  };
  if (portrait.addEventListener) portrait.addEventListener('change',update);
  else portrait.addListener(update);
  window.addEventListener('pageshow',update);
  update();
})();
