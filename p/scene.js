'use strict';
(() => {
  const $=s=>document.querySelector(s);
  const canonical=$('link[rel="canonical"]').href;
  const sections=Array.from(document.querySelectorAll('section[data-part]'));
  const tabs=Array.from(document.querySelectorAll('button[data-part]'));
  const selector=$('#selector');
  let part=0;
  const copy=$('#copy'), link=$('#share'), msg=$('#message');
  const text=()=>sections[part].querySelector('.prompt');
  const suffix=()=>part?'#take-'+(part+1):'';
  const permalink=()=>canonical+suffix();
  const status=words=>{
    clearTimeout(msg.timer);
    msg.textContent=words;
    msg.timer=setTimeout(()=>msg.textContent='',1800);
  };
  const reset=b=>{
    clearTimeout(b.timer);
    b.classList.remove('done');
    b.querySelector('span').textContent=b.dataset.title;
  };
  async function put(b,event){
    if(b.disabled)return;
    const current=text(),value=b===copy?current.textContent:permalink();
    b.disabled=true;
    let ok=false;
    try{
      await navigator.clipboard.writeText(value);
      ok=true;
    }catch{
      const box=document.createElement('textarea');
      box.value=value;box.className='clip';
      box.readOnly=true;document.body.appendChild(box);
      box.focus({preventScroll:true});
      box.select();box.setSelectionRange(0,value.length);
      try{ok=document.execCommand('copy')}catch{}
      box.remove();
    }finally{b.disabled=false;b.focus({preventScroll:true})}
    if(!ok){
      if(b===link){window.prompt('复制链接',value);return}
      const range=document.createRange();range.selectNodeContents(current);
      const selection=getSelection();
      selection.removeAllRanges();selection.addRange(range);
      current.scrollIntoView({block:'start'});
      status('已选中文字，长按或按快捷键复制');return;
    }
    if(b===copy){try{window.pgCopyDone?.(event)}catch{}}
    if(current!==text())return;
    clearTimeout(b.timer);
    b.classList.add('done');
    b.querySelector('span').textContent='已复制';
    b.timer=setTimeout(()=>reset(b),1350);
    status((b===link?'链接':'提示词')+'已复制');
  }
  for(const b of [copy,link]){
    b.dataset.title=b.querySelector('span').textContent;
    b.onclick=event=>put(b,event);
  }
  const img=$('.frame img');
  function select(i,update){
    if(!Number.isInteger(i)||i<0||i>=sections.length)i=0;
    part=i;
    sections.forEach((s,n)=>{s.hidden=n!==i});
    tabs.forEach((b,n)=>{b.setAttribute('aria-pressed',String(n===i))});
    if(selector)selector.value=String(i);
    const current=sections[i],frame=current.querySelector('.still');
    if(frame&&img){
      const url=i===0?img.dataset.poster:frame.href;
      img.dataset.alt=frame.dataset.backup||'';
      img.alt=current.getAttribute('aria-label');
      if(img.getAttribute('src')!==url){
        img.hidden=false;
        img.src=url;
      }
    }
    $('#kind').textContent=current.dataset.kind;
    if(update)history.replaceState(null,'',location.pathname+location.search+suffix());
    reset(link);reset(copy);msg.textContent='';
  }
  const readHash=()=>{const match=location.hash.match(/^#take-([1-9]\d*)$/);select(match?Number(match[1])-1:0,false)};
  if(img)img.dataset.poster=img.getAttribute('src')||'';
  if(sections.length>1){
    tabs.forEach((b,n)=>{b.onclick=()=>select(n,true)});
    if(selector)selector.onchange=()=>select(Number(selector.value),true);
    for(const heading of document.querySelectorAll('.part-heading'))heading.hidden=true;
    $('#controls').hidden=false;
    readHash();window.addEventListener('hashchange',readHash);
  }
  const anim=$('[data-gif]');
  if(anim&&img){
    const still=img.getAttribute('src');
    const label=anim.querySelector('span');
    const startText=label.textContent;
    anim.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      if(img.getAttribute('src')===anim.dataset.gif){
        img.src=still;label.textContent=startText;
      }else{
        img.src=anim.dataset.gif;label.textContent='加载中…';
      }
    });
    img.addEventListener('load',()=>{label.textContent=img.src===anim.dataset.gif?'看封面':startText});
    img.addEventListener('error',()=>{
      if(img.src!==anim.dataset.gif)return;
      img.src=still;label.textContent='打开动图 ↗';anim.href=anim.dataset.gif;
      anim.replaceWith(anim.cloneNode(true));
    });
  }
  const v=$('video');
  if(v){
    const fallback=()=>{
      const pic=$('#fallback');
      v.hidden=true;pic.hidden=false;
      if(!pic.querySelector('img').hasAttribute('src'))pic.querySelector('img').src=v.poster;
    };
    v.addEventListener('error',fallback);
    if(v.error)fallback();
    const size=()=>v.classList.toggle('tall',v.videoHeight>v.videoWidth);
    v.addEventListener('loadedmetadata',size);if(v.readyState)size();
    document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause()});
    window.addEventListener('pagehide',()=>v.pause());
  }

  if(img){
    const swap=event=>{
      if(event&&(!img.complete||img.naturalWidth))return;
      if(img.dataset.alt&&img.src!==img.dataset.alt){img.src=img.dataset.alt}
      else img.hidden=true;
    };
    img.addEventListener('error',swap);
    if(img.getAttribute('src')&&img.complete&&!img.naturalWidth)swap();
  }
  document.querySelector('.buttons').hidden=false;
})();
;/* Minimal daily browser counts. No URLs, search terms, prompt text, clipboard data or cookies. */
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
