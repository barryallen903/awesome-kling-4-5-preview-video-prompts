
'use strict';
const $=s=>document.querySelector(s);
const payload=$('#db'), data=JSON.parse(payload.textContent);
payload.remove();
const prep=$('#setup');

const draw=(tag,cls='',text='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const glyphs={copy:'M8 9h11v12H8zM5 16H3V3h11v3',done:'m4 12 5 5L20 6',play:'M6 3l14 9-14 9z',share:'M10.5 13.5a4.6 4.6 0 0 0 6.5 0l3-3a4.6 4.6 0 0 0-6.5-6.5l-1.7 1.7M13.5 10.5a4.6 4.6 0 0 0-6.5 0l-3 3A4.6 4.6 0 0 0 10.5 20l1.7-1.7'};
function icon(k){
 const ns='http://www.w3.org/2000/svg',v=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
 v.setAttribute('aria-hidden','true');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('fill',k==='play'?'currentColor':'none');
 v.setAttribute('stroke','currentColor');v.setAttribute('stroke-width','1.9');v.setAttribute('stroke-linejoin','round');v.setAttribute('stroke-linecap','round');
 p.setAttribute('d',glyphs[k]);v.append(p);return v;
}
function link(text,href,cls=''){const a=draw('a',cls,text);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a}
const url=new URL(location.href);
let en=url.searchParams.get('lang')==='en';
function tr(s){if(!s)return '';if(!en)return s;return data.dict[s]||s.replace(/(\d+) 秒/g,'$1s').replace(/、/g,', ')}
const title=c=>en?c.en:c.t;

function notice(str){
 const el=$('#toast');document.body.append(el);el.textContent=str;clearTimeout(toastUntil);
 toastUntil=setTimeout(()=>{el.textContent=''},1650);
}

function rowOk(c,v){return Array.isArray(v)&&v.length===1+(c.parts?.length||0)&&v.every(s=>typeof s==='string'&&s.length>0)}

async function fetchRow(c,partial){
 const [a,b]=c.at,controller=new AbortController(),timer=setTimeout(()=>controller.abort(),partial?12000:28000);
 try{
  const r=await fetch(data.words,{credentials:'omit',signal:controller.signal,priority:'high',headers:partial?{Range:'bytes='+a+'-'+b}:{}});
  if(!r.ok)throw Error('unavailable');
  let row;
  if(r.status===206){
   if(r.headers.get('Content-Encoding')&&r.headers.get('Content-Encoding')!=='identity'){
    r.body?.cancel().catch(()=>{});throw Error('compressed range')
   }
   row=await r.json()
  }else if(r.status===200&&r.body?.getReader&&window.TextDecoder){
   const reader=r.body.getReader(),part=new Uint8Array(b-a+1);let end=0;
   try{
    while(end<=b){
     const packet=await reader.read();if(packet.done)throw Error('short');
     const begin=end;end+=packet.value.length;
     if(end>a)part.set(packet.value.subarray(Math.max(0,a-begin),Math.min(packet.value.length,b+1-begin)),Math.max(0,begin-a))
    }
    row=JSON.parse(new TextDecoder().decode(part))
   }finally{reader.cancel().catch(()=>{})}
  }else if(r.status===200)row=(await r.json()).find(x=>x[0]===c.id);
  if(!Array.isArray(row)||row[0]!==c.id)throw Error('entry');
  return remember(c,row.slice(1))
 }finally{clearTimeout(timer)}
}

function fallback(text){
 const pos=window.scrollY, ae=document.activeElement,tmp=draw('textarea');tmp.setAttribute('readonly','');tmp.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none';tmp.value=text;
 document.body.append(tmp);tmp.focus({preventScroll:true});tmp.select();tmp.setSelectionRange(0,text.length);
 let ok=false;
 try{ok=document.execCommand('copy')}catch{}
 finally{tmp.remove();if(ae)ae.focus({preventScroll:true});if(pos!==window.scrollY)window.scrollTo(0,pos)}
 return ok;
}
async function put(value){
 if(typeof value==='string'){if(!value)return false;try{await navigator.clipboard.writeText(value);return true}catch{return fallback(value)}}
 if(window.ClipboardItem&&navigator.clipboard?.write){
  try{
   const blob=value.then(txt=>new Blob([txt],{type:'text/plain'}));
   blob.catch(()=>{});await navigator.clipboard.write([new ClipboardItem({'text/plain':blob})]);return true
  }catch{}
 }
 return put(await value)
}
function copyBtn(c,which=0,custom=null){
 const b=draw('button','copy');b.type='button';
 const lbl=c.parts?.length?(which?c.parts[which-1]:c.first):'';
 const caption=tr(which===0&&c.action?c.action:'复制');let timer,busy=false;
 function status(g,s){b.replaceChildren(icon(g),document.createTextNode(s))}
 status('copy',caption);
 b.setAttribute('aria-label',en?'Copy '+title(c)+(lbl?' · '+tr(lbl):'')+' prompt':'复制'+c.t+(lbl?' · '+lbl:'')+'的提示词');
 b.addEventListener('click',async(copyEvent)=>{
  if(busy)return;
  busy=true;b.setAttribute('aria-busy','true');clearTimeout(timer);
  try{
   const txt=custom?custom():wordRows.get(c.id)?.[which]||words(c).then(row=>row[which]);
   if(typeof txt!=='string')b.textContent='…';
   if(await put(txt)){
    try{window.pgCopyDone?.(copyEvent)}catch{}
    b.classList.add('done');status('done',tr('已复制'));
    copiedHint(lbl);
    timer=setTimeout(()=>{status('copy',caption);b.classList.remove('done')},1800);
   }else{
    
    const p=main.querySelectorAll('pre')[which];
    if(p){const r=document.createRange();r.selectNodeContents(p);const s=window.getSelection();s.removeAllRanges();s.addRange(r);p.scrollIntoView({block:'nearest'});notice(tr('已选中文字，请点系统菜单里的复制'))}
    status('copy',caption)
   }
  }catch{
   status('copy',caption);
   notice(tr('请稍后重试'))
  }finally{busy=false;b.removeAttribute('aria-busy')}
 });
 return b;
}
let starHinted=false;
function copiedHint(lbl){
 const ok=tr('已复制')+(lbl?' · '+tr(lbl):'');
 if(starHinted){if(lbl)notice(ok);return}
 starHinted=true;notice(ok);clearTimeout(toastUntil);
 const toast=$('#toast'),star=link(en?'☆ Star on GitHub ↗':'☆ 去 GitHub 收藏 ↗',data.repo,'save');
 toast.append(star);
 const dismiss=()=>{if(!toast.matches(':focus-within,:hover'))toast.textContent='';else toastUntil=setTimeout(dismiss,850)};
 toastUntil=setTimeout(dismiss,3700)
}
function shareBtn(c){
 const b=draw('button','share');b.type='button';
 const paint=state=>b.replaceChildren(icon(state),draw('span','',en?'Share':'分享'));
 paint('share');b.title=en?'Share this prompt':'分享这条提示词';b.setAttribute('aria-label',b.title);
 b.onclick=async()=>{
  const u=new URL(c.page?'p/'+c.page+'.html':'',data.home);if(en)u.searchParams.set('lang','en');if(!c.page)u.hash=c.id;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
   try{await navigator.share({title:title(c)+' · '+data.title,text:title(c)+' · '+data.title+' '+tr('视频提示词'),url:u.href});return}
   catch(e){if(e.name==='AbortError')return}
  }
  if(await put(u.href)){notice(tr('链接已复制'));paint('done');setTimeout(()=>paint('share'),1450)}else notice(tr('请稍后重试'))
 };
 return b
}


// Only near-screen posters are mounted. All cards share one active motion preview.
const touch=()=>matchMedia('(hover:none),(pointer:coarse)').matches;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const light=()=>reduced.matches||navigator.connection?.saveData||/^(?:slow-2g|2g|3g)$/.test(navigator.connection?.effectiveType||'');

let playing=null,waiting=null,previewJob=0;
function dispose(node){
 if(!node)return;
 if(node.tagName==='VIDEO'){node.pause();node.removeAttribute('src');node.load()}
 else if(node.tagName==='CANVAS'){node.width=1;node.height=1}
 else if(node.tagName==='IMG')node.removeAttribute('src');
 node.remove()
}
function stopPreview(){
 clearTimeout(previewJob);const prev=waiting;waiting=null;prev?.update?.();
 const current=playing;playing=null;
 if(!current)return;
 clearTimeout(current.cut);clearTimeout(current.expire);
 current.wrap.classList.remove('showing','buffering');current.wrap.update?.();
 if(current.el){current.el.onerror=current.el.onplaying=current.el.onloadeddata=current.el.onload=current.el.onended=null;dispose(current.el)}
}
// Only verified backups up to 2.5 MiB qualify for autoplay.
const smallBackups=new Set(["https://video.twimg.com/amplify_video/2132484703873638400/vid/avc1/482x270/ICSf9EREHV7yHwhp.mp4?tag=29","https://video.twimg.com/amplify_video/2132815699219525632/vid/avc1/320x360/1z1xzd7f6FlAKaCw.mp4?tag=29","https://video.twimg.com/amplify_video/2133013491309260800/vid/avc1/474x270/AISmQ24tzwCgsEVq.mp4?tag=29","https://video.twimg.com/amplify_video/2133263372632440832/vid/avc1/480x270/TxxRgtPLzNUiCeV1.mp4?tag=29","https://video.twimg.com/amplify_video/2133356408125239296/vid/avc1/320x362/O9lke60il7eAYGEx.mp4?tag=29"]);
function preview(wrap,force=false){
 if(!wrap||!wrap.isConnected||document.hidden||(!force&&light())||playing?.wrap===wrap)return;
 const c=wrap.record;if(!c?.m||c.off)return;
 const rect=wrap.getBoundingClientRect();
 if(rect.bottom<=12||rect.top>=innerHeight-12)return;
 stopPreview();
 wrap.classList.add('buffering');
 const run=playing={wrap},movies=[c.m,(force||smallBackups.has(c.fallback))?c.fallback:null].filter(Boolean);
 // Try the lightweight preview first. An explicit replay can use the original clip.
 if(force&&movies.length>1&&movies[1].startsWith('https://video.twimg.com/')&&!/\.mp4(?:[?#]|$)/i.test(movies[0]))movies.reverse();
 wrap.update?.();
 function play(i){
  if(playing!==run)return;
  if(i>=movies.length){stopPreview();if(wrap.id==='sample'){notice(tr('预览未载入'));wrap.update?.()}else c.off=true;return}
  const u=movies[i],isFilm=/\.mp4(?:\?|#|$)/i.test(u),full=isFilm&&(c.remote||u.startsWith('https://video.twimg.com/'));
  if(!force&&touch()&&wrap.id!=='sample'&&full&&(!c.lite||i!==0)){stopPreview();return}
  const v=draw(isFilm?'video':'img','motion');run.el=v;
  v.setAttribute('aria-hidden','true');v.setAttribute('tabindex','-1');
  const active=()=>playing===run&&run.el===v;
  const fail=()=>{
   if(!active())return;
   clearTimeout(run.expire);run.el=null;v.onerror=null;dispose(v);play(i+1)
  };
  const show=()=>{
   if(!active())return;
   clearTimeout(run.expire);
   const toast=$('#toast');if(wrap.id==='sample'&&toast?.textContent===tr('预览未载入')){toast.textContent='';clearTimeout(toastUntil)}
   const ratio=isFilm?v.videoWidth/v.videoHeight:v.naturalWidth/v.naturalHeight;
   v.classList.toggle('narrow',ratio<1.35);
   v.classList.add('seen');wrap.classList.remove('buffering');wrap.classList.add('showing');
   run.cut=setTimeout(()=>{if(active())stopPreview()},full?5300:12000)
  };
  v.onerror=fail;run.expire=setTimeout(fail,i===0&&movies.length>1?3600:10000);
  if(isFilm){
   v.preload='none';v.muted=true;v.defaultMuted=true;v.playsInline=true;v.disablePictureInPicture=true;
   v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('disableremoteplayback','');
   v.onplaying=()=>{if(active()&&!wrap.classList.contains('showing'))show()};
   v.onended=()=>{if(active())stopPreview()};v.loop=!full;
   wrap.append(v);
   v.src=u+(full?'#t=0,5':'');
   v.play().catch(e=>{if(!active())return;if(e.name==='NotAllowedError'&&!/\.(?:webp|gif)(?:[?#]|$)/i.test(movies[i+1]||''))stopPreview();else fail()})
  }else{
   v.alt='';v.decoding='async';v.referrerPolicy='no-referrer';v.onload=show;
   wrap.append(v);v.src=u
  }
 }
 play(0)
}
function schedule(wrap,ms){
 if(!wrap||!wrap.record?.m||wrap.record.off||wrap.record.manual||waiting===wrap||playing?.wrap===wrap||light())return;
 stopPreview();waiting=wrap;
 previewJob=setTimeout(()=>{waiting=null;preview(wrap);wrap.update?.()},ms)
}

function mountPoster(wrap){
 if(wrap.cleanup)return;
 const c=wrap.record;let done=false,removed=false,backupStarted=false,backupFailed=false,firstFailed=false,backupTimer;
 const ids=[];
 function lost(){
  if(removed||done||!firstFailed||!backupFailed)return;
  wrap.classList.add('missing');
  const tag=wrap.querySelector('.cover');
  if(tag)tag.textContent=title(c);
 }
 function get(src,alt){
  if(removed||done)return;
  if((src===c.fallback&&!smallBackups.has(src))||(light()&&(src===c.m||src===c.fallback||(c.freeze&&(!c.still||alt))))){
   if(alt)backupFailed=true;else{firstFailed=true;backup()}lost();return
  }
  const im=new Image();ids.push(im);im.alt=title(c);im.decoding='async';im.referrerPolicy='no-referrer';im.className='poster';
  if(wrap.quick)im.fetchPriority='high';
  im.onerror=()=>{if(removed||done)return;if(alt)backupFailed=true;else{firstFailed=true;backup()}lost()};
  im.onload=()=>{
   if(removed||done||!im.naturalWidth)return;
   done=true;clearTimeout(backupTimer);
   for(const other of ids)if(other!==im){other.onerror=other.onload=null;other.removeAttribute('src')}
   const ratio=im.naturalWidth/im.naturalHeight;
   let p=im;
   if(c.freeze&&(!c.still||alt)){
    try{
     p=draw('canvas','poster');p.width=Math.min(im.naturalWidth,Math.round(500*Math.min(1,ratio)));p.height=Math.round(p.width/ratio);
     p.setAttribute('role','img');p.setAttribute('aria-label',title(c));
     p.getContext('2d').drawImage(im,0,0,p.width,p.height);
     im.onerror=im.onload=null;im.removeAttribute('src')
    }catch{p=im}
   }
   p.classList.toggle('narrow',ratio<1.35);
   wrap.prepend(p);wrap.classList.add('loaded');wrap.classList.remove('missing');ids.length=0
  };
  im.src=src
 }
 function backup(){if(removed||done||backupStarted)return;backupStarted=true;if(c.alt&&c.alt!==c.img)get(c.alt,true);else{backupFailed=true;lost()}}
 wrap.cleanup=()=>{
  removed=true;clearTimeout(backupTimer);for(const im of ids){im.onload=im.onerror=null;im.removeAttribute('src')}
  ids.length=0;dispose(wrap.querySelector('.poster'));wrap.classList.remove('loaded');wrap.cleanup=null
 };
 get(c.img,false);backupTimer=setTimeout(backup,wrap.quick?1150:2900)
}

function makeSample(c){
 const frame=draw('div','');frame.id='sample';
 frame.append(draw('span','cover',title(c)));
 if(c.m){
  const b=draw('button','switch');b.type='button';
  const update=()=>{
   const go=playing?.wrap!==frame&&waiting!==frame;
   b.textContent=tr(go?'播放预览':'暂停预览');
   b.setAttribute('aria-pressed',String(!go))
  };
  frame.update=update;
  b.onclick=()=>{if(playing?.wrap===frame||waiting===frame)stopPreview();else{c.off=false;preview(frame,true)}update()};
  update();frame.append(b);
 }
 if(c.clip){const more=link('',c.clip,'playBig');more.append(icon('play'),document.createTextNode(tr('看原片 ↗')));frame.append(more)}
 $('#view').replaceChildren(frame);attach(frame,c,true);
 return frame
}

const main=$('#body'),wordRows=new Map(),c=data.card,book=data.repo+'/blob/main/'+c.href;
let toastUntil;
const sourceWords=Array.from(main.querySelectorAll('pre'),p=>p.textContent);
if(rowOk(c,sourceWords))wordRows.set(c.id,sourceWords);
else if(c.inline)wordRows.set(c.id,c.inline);
const originalTitle=document.title;
function remember(c,parts){
 if(!rowOk(c,parts))throw Error('row');
 wordRows.set(c.id,parts);
 return parts
}
let working;
function words(c){
 if(wordRows.has(c.id))return Promise.resolve(wordRows.get(c.id));
 if(!working)working=fetchRow(c,true).catch(()=>fetchRow(c,false)).finally(()=>working=null);
 return working
}
let renderId=0;
function attach(frame,c){
 frame.record=c;frame.quick=true;mountPoster(frame)
}
async function renderReader(){
 const id=++renderId;
 const last=$('#sample');
 if(last){stopPreview();last.cleanup?.();last.remove()}
 document.documentElement.lang=en?'en':'zh-CN';document.title=en?title(c)+' · '+data.title+' '+(c.img?'video prompt':'video exercise'):originalTitle;
 const privacy=$('#pg-privacy');if(privacy){privacy.textContent=en?'Privacy':'统计设置';privacy.href='../privacy.html'+(en?'?lang=en':'')}
 const hint=$('#insight'),dir=$('#dir'),related=$('#next');
 if(hint){const idea=hint.querySelector('span');idea.textContent=en?idea.dataset.en:idea.dataset.zh}
 if(dir){dir.href='../explore.html'+(en?'?lang=en':'');dir.textContent=en?'Browse by scene':'作品目录'}
 if(related){
  related.setAttribute('aria-label',en?'Related prompts':'接着看');
  related.querySelector('strong').textContent=en?'See also':'接着看';
  for(const a of related.querySelectorAll('a')){
   a.textContent=en?a.dataset.en:a.dataset.zh;
   const u=new URL(a.href);if(en)u.searchParams.set('lang','en');else u.searchParams.delete('lang');a.href=u.href
  }
 }
 $('#lang').textContent=en?'中文':'EN';$('#lang').setAttribute('aria-label',en?'切换到中文':'Switch to English');
 $('#title').textContent=title(c);
 const home=data.home+(en?'?lang=en':'');
 $('#brand').href=home;$('#total').textContent=en?'Browse '+data.count+' prompts':'全部 '+data.count+' 组提示词';
 $('#all').textContent=(en?'Browse all '+data.count+' prompts':'看全部 '+data.count+' 组提示词')+' ↗';$('#all').href=home;
 $('#book').href=book;$('#book').textContent=en?'Read on GitHub ↗':'GitHub 原文 ↗';
 $('#star').title=en?'Star this repository on GitHub':'去 GitHub 收藏这个库';
 const meta=$('#meta'),add=node=>{if(meta.childNodes.length)meta.append(' · ');meta.append(node)};
 meta.replaceChildren();if(c.post)add(link('@'+c.by,c.post));if(c.source&&c.source!==c.post)add(link(tr(c.kind||'原帖'),c.source));else if(c.kind)add(tr(c.kind));
 if(c.ref)add(link(tr('首帧图'),c.ref));if(c.need&&(!prep||c.frameSource))add(c.frameSource?link(c.page==='comic-leak'?(en?'View first-frame composition ↗':'查看首帧构图参考 ↗'):tr(c.need)+' ↗',c.frameSource):tr(c.need));if(c.license)add(link(tr(c.license[0]),c.license[1]));
 $('#note').textContent=tr(c.note);$('#note').hidden=!c.note;
 const head=draw('div');head.id='tools';const actions=()=>{head.replaceChildren(draw('strong','',tr(c.first||'提示词')),shareBtn(c),copyBtn(c))};
 actions();const busy=draw('p','input-note',tr('载入原词…'));busy.setAttribute('role','status');
 main.replaceChildren(head,busy);
 if(prep){
  prep.textContent=en?prep.dataset.en:prep.dataset.zh;
  main.insertBefore(prep,busy);
  head.querySelector('.copy')?.setAttribute('aria-describedby',prep.id)
 }
 const frame=c.img?makeSample(c):null;
 if(frame&&c.m){schedule(frame,230);frame.update?.()}
 try{
  const parts=await words(c);if(id!==renderId)return;
  if(!rowOk(c,parts))throw Error('invalid entry');
  busy.remove();main.append(draw('pre','',parts[0]));
  (c.parts||[]).forEach((p,i)=>{const row=draw('div','part');row.append(draw('strong','',tr(p)),copyBtn(c,i+1));main.append(row,draw('pre','',parts[i+1]))});
  const refs=draw('div','refs');
  if(c.credit&&![c.source,c.clip,c.post].includes(c.credit))refs.append(link(tr('预览出处 ↗'),c.credit));
  if(refs.childNodes.length)main.append(refs)
 }catch{
  if(id!==renderId)return;busy.textContent=tr('未能加载提示词');
  const retry=draw('button','again',tr('重试'));retry.onclick=renderReader;
  main.append(retry,document.createTextNode('　'),link(tr('去 GitHub 看原词 ↗'),book))
 }
}
$('#lang').onclick=()=>{en=!en;const next=new URL(location.href);if(en)next.searchParams.set('lang','en');else next.searchParams.delete('lang');history.replaceState(null,'',next);renderReader()};
window.addEventListener('pagehide',stopPreview);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview()});
window.addEventListener('scroll',()=>{const f=$('#sample');if(f&&(playing||waiting)){const r=f.getBoundingClientRect();if(r.bottom<=16||r.top>=innerHeight-16)stopPreview()}},{passive:true});
function mediaChanged(){
 if(light())stopPreview();
 for(const wrap of [$('#sample')]){
  if(!wrap?.record?.freeze||!wrap.cleanup||wrap.classList.contains("loaded"))continue;
  wrap.cleanup();mountPoster(wrap)
 }
}
reduced.addEventListener?.('change',mediaChanged);
navigator.connection?.addEventListener?.('change',mediaChanged);
renderReader();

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
