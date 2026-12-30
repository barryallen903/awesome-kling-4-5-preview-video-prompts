/* Minimal daily browser counts. No URLs, search terms, prompt text, clipboard data or cookies. */
(() => {
  'use strict';
  const site = 'kling', target = 'https://prompt-gallery-daily-k63.regal-tiger-8806.chatgpt.site/collect';
  const blockedKey = 'pg-count-off-v1', dailyKey = 'pg-visitor-day-v1';
  const automated = /bot\b|crawler|spider|headless|lighthouse|preview|scrap(?:er|y)|slurp|curl\/|wget\/|python-|httpclient|phantomjs|playwright|puppeteer|selenium|pagespeed|facebookexternalhit|whatsapp\/|monitoring|bingpreview|bytespider|uptimerobot|petalbot|amazonbot|fetcher|scanbot|googleother|google-inspectiontool|weixinbot|embedly|datadog|axios\/|node-fetch|go-http-client|archive\.org|ia_archiver|cfnetwork.*bot/i;
  if (location.origin !== 'https://barryallen903.github.io' || window.self !== window.top ||
      navigator.webdriver || !navigator.userAgent || automated.test(navigator.userAgent) ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  const excluded = () => { try {return localStorage.getItem(blockedKey)==='1'} catch {return true} };
  if (excluded()) return;
  const day = (delta=0) => new Date(Date.now()+delta+28800000).toISOString().slice(0,10);
  const nonce = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x=>x.toString(16).padStart(2,'0')).join('');
  let todayDone='', pending='', timer=0, offset=0, pause=0;
  const pauseKey='pg-retry-after-v1';
  function coolDown(ms){
    pause=Date.now()+ms;
    try {sessionStorage.setItem(pauseKey,String(pause))}catch{}
  }
  try{const saved=Number(sessionStorage.getItem(pauseKey));if(saved>Date.now()&&saved<=Date.now()+900000)pause=saved}catch{}
  function identify(d) {
    const stored=localStorage.getItem(dailyKey)||'';
    if(stored.slice(0,11)===d+'/' && /^[0-9a-f]{32}$/.test(stored.slice(11))) return stored.slice(11);
    const v=nonce();
    localStorage.setItem(dailyKey,d+'/'+v);
    return v
  }
  async function send(copy=false) {
    if(Date.now()<pause || excluded() || document.prerendering || (!copy && document.visibilityState !== 'visible'))return;
    const d=day(offset), mark='pg-seen-v1-'+site;
    if(!copy && (todayDone===d || pending===d || localStorage.getItem(mark)===d))return;
    if(!copy)pending=d;
    try {
      const visitor=navigator.locks?.request ? await navigator.locks.request(dailyKey,()=>identify(d)) : identify(d);
      const slot=copy?nonce():'v';
      const payload={day:d,site,visitor,slot};
      // Idempotent retry: the same copy slot cannot be counted twice.
      for(let attempt=0;attempt<2;attempt++){
        if(excluded())return;
        try{
          const res=await fetch(target,{method:'POST',body:JSON.stringify(payload),cache:'no-store',keepalive:true,
            credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',mode:'cors',signal:window.AbortSignal?.timeout?.(6500)});
          if(res.status===204) {
            if(!excluded()) { todayDone=payload.day;localStorage.setItem(mark,payload.day) }
            return
          }
          if(res.status===409 && attempt===0) {
            const now=Number(await res.text());
            if(!Number.isSafeInteger(now) || Math.abs(now-Date.now())>3*86400000)return;
            offset=now-Date.now();payload.day=day(offset);payload.visitor=identify(payload.day);continue
          }
          if(res.status<500){
            if([202,401,403,404,429].includes(res.status))coolDown(900000);
            else coolDown(60000);
            return;
          }
        }catch{}
        if(!attempt)await new Promise(resolve=>setTimeout(resolve,1100));
      }
      coolDown(60000);
    }finally {if(!copy)pending=''}
  }
  function visible() {
    clearTimeout(timer);
    if(document.visibilityState==='visible' && !document.prerendering)
      timer=setTimeout(()=>{send().catch(()=>{})},1200);
  }
  function active(e) {
    if(e.isTrusted && todayDone!==day(offset))send().catch(()=>{});
  }
  for(const type of ['pointerdown','keydown','wheel','touchstart'])
    window.addEventListener(type,active,{capture:true,passive:true});
  window.addEventListener('pageshow',visible);
  document.addEventListener('visibilitychange',visible);
  document.addEventListener('prerenderingchange',visible);
  window.addEventListener('storage',e=>{if(e.key===blockedKey && !excluded())visible()});
  window.pgCopyDone = e=>{ if(e?.isTrusted===true)send(true).catch(()=>{}); };
  visible()
})();
