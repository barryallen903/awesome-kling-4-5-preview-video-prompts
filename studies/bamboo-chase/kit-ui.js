/* This preference controls the card only. GitHub checks access to the private
   repository on every download. No GitHub token or file is stored here. */
(() => {
  'use strict';
  const card = document.getElementById('authorKit');
  if (!card || window.self !== window.top || !window.isSecureContext) return;
  const key = 'bamboo-chase:kit-view:v1';
  const handoff = /^#kit-([0-9a-f]{40})$/.exec(location.hash);
  const pin = 'e969c4cc509e105dce4305afab65f849c89000e1686a36c998826e7197eb0a9e';
  let preference = handoff?.[1];
  if (handoff) {
    history.replaceState(history.state, '', location.pathname + location.search + '#read');
  } else {
    try { preference = localStorage.getItem(key); } catch { return; }
  }
  if (!/^[0-9a-f]{40}$/.test(preference || '') || !crypto.subtle) return;
  crypto.subtle.digest('SHA-256', new TextEncoder().encode(preference)).then(bytes => {
    const check = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
    if (check !== pin) return;
    if (handoff) {
      try { localStorage.setItem(key, preference); } catch {}
    }
    card.removeAttribute('aria-disabled');
    card.removeAttribute('role');
    card.href = 'https://github.com/barryallen903/kling-study-files/raw/refs/heads/main/bamboo-chase.zip';
    card.rel = 'noopener noreferrer nofollow';
    card.target = '_blank';
    card.setAttribute('aria-label', '下载提示词与拉片表，需要本人 GitHub 账号');
    card.title = '请使用本人的 GitHub 账号下载';
    card.querySelector('span').textContent = '私人下载 · ZIP · 409 KB';
    card.querySelector('svg').innerHTML = '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>';
    if (handoff) requestAnimationFrame(() => {
      card.focus({preventScroll:true});
      card.scrollIntoView({block:'center', behavior:'instant'});
    });
  }).catch(() => {});
})();
