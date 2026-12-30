/* 一格为 40 ms。界面的帧号取自原片，复制的时间码从本段零点开始。 */
'use strict';
const $=id=>document.getElementById(id), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const shapes={
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 compare:'M2 5h7v14H2zM15 5h7v14h-7zM12 3v18',download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 link:'M10 13a5 5 0 0 0 7.4.5l3-3a5 5 0 0 0-7-7l-1.8 1.8M14 11a5 5 0 0 0-7.4-.5l-3 3a5 5 0 0 0 7 7l1.8-1.8',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',check:'m4 12 5 5L20 6',sync:'M4 7h13l-3-3m6 13H7l3 3M17 7l-3 3m-7 7 3-3',
 up:'M6 18 18 6M7 6h11v11',prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',x:'m6 6 12 12M6 18 18 6',
 play:'M6 3.7v16.6L20 12z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
 stepL:'M5 5v14M19 5 8 12l11 7z',stepR:'M19 5v14M5 5l11 7-11 7z',loop:'M17 2l4 4-4 4m4-4H6a3 3 0 0 0-3 3v2m4 11-4-4 4-4m-4 4h15a3 3 0 0 0 3-3v-2',
 full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',aim:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M10 9l5 3-5 3z',
 wave:'M2 12h4l2-7 4 14 3-11 2 4h5',filter:'M3 5h18M6 12h12m-9 7h6',book:'M12 5v16M12 5C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 1Z',
 git:'M12 .8A11.5 11.5 0 0 0 8.36 23.2c.57.1.79-.25.79-.55v-2.13c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.27-1.69-1.27-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.3-5.26-1.29-5.26-5.72 0-1.26.45-2.3 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a10.99 10.99 0 0 1 5.77 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.45-2.71 5.42-5.28 5.71.42.36.78 1.06.78 2.15v3.15c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .8Z'
};
function icon(k){const filled=['play','pause','git'].includes(k);return '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" '+(filled?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"')+'><path d="'+shapes[k]+'"/></svg>'}
$$('i[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const {clips,shots,focus}=STUDY,film=$('film'),stage=$('stage'),doc=$('doc'), all=clips.slice(0,12), fps=25;
const pad=x=>String(x).padStart(2,'0'), tag=x=>'F'+String(x).padStart(4,'0'), clock=x=>pad(Math.floor(x/1500))+':'+pad(Math.floor(x/25)%60)+'.'+pad(x%25*4), seconds=x=>(x/fps).toFixed(2), trim=s=>s.replace(/\.?0+$/,'');
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const frameURL=p=>'frames/'+p.id+'.webp', media=p=>'media/'+p.id+'.mp4';
const origin='https://www.bilibili.com/video/BV1TZSYzjENX/',home='https://barryallen903.github.io/awesome-kling-4-5-preview-video-prompts/studies/bamboo-chase/';
const byId=id=>clips.find(p=>p.id===id)||clips[8], clamp=(x,a,b)=>Math.min(b,Math.max(x,a));
let clip,fmt='B',mode='prompt',lineIdx=-1,frame,beats=[],rows=[],sync=true,serial=0,want=null,playback=false,loop=false;
let tickId, hideTimer,noticeTimer,copyTimer,updater=0;
function notice(txt){clearTimeout(noticeTimer);$('toast').textContent=txt;$('toast').hidden=false;noticeTimer=setTimeout(()=>$('toast').hidden=true,2350)}
function compose(p,k){
 const h=p.lines;
 if(k==='D')return JSON.stringify({scene:p.base,shots:h.map(x=>({time:x[1],action:x[2]}))},null,2);
 return (k==='C'?p.intro:p.base)+'\n\n'+h.map(([f,t,body,title,view,cam,who,axis])=>
   k==='C'?t+' · '+title+'\n画面内容　'+body+'\n景别与构图　'+view+'\n运镜手法　'+cam+'\n人物调度　'+who+'\n轴线方向　'+axis:
   (k==='B'?t+'　':'')+body).join('\n\n');
}
function stateLink(extra=false){
 let u=new URL(location.protocol==='file:'&&extra?home:location.href);
 u.search='';u.hash='';u.searchParams.set('clip',clip.id);u.searchParams.set('format',fmt);
 if(mode==='shots')u.searchParams.set('view','shots');
 if(extra && (frame!==clip.a||film.hasAttribute('src')))u.searchParams.set('frame',frame);
 return u;
}
function route(push=false,exact=false){
 if(location.protocol==='file:')return;
 const link=stateLink(exact);
 if(link.href!==location.href)history[push?'pushState':'replaceState'](null,'',link);
}
async function put(value){
 if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(value);return true}catch{}
 let box=document.createElement('textarea');box.value=value;box.setAttribute('readonly','');box.style.cssText='position:fixed;top:0;left:-5000px';document.body.append(box);
 let old=document.activeElement;box.select();let ok=false;try{ok=document.execCommand('copy')}catch{}box.remove();old?.focus({preventScroll:true});return ok;
}
$('copy').onclick=async e=>{
 const target=clip,k=fmt;
 if(await put(compose(target,k))){
  try{window.pgCopyDone?.(e)}catch{}
  if(target===clip && k===fmt){$('copy').innerHTML=icon('check')+'<span>已复制</span>';clearTimeout(copyTimer);copyTimer=setTimeout(restoreCopy,1800)}
  notice(target.id+' · '+k+' 版提示词已复制');
 }else{const range=document.createRange();range.selectNodeContents(doc);let s=getSelection();s.removeAllRanges();s.addRange(range);notice('浏览器未授权复制，可在 GitHub 复制本段原文')}
};
function restoreCopy(){clearTimeout(copyTimer);$('copy').innerHTML=icon('copy')+'<span>复制提示词</span>'}
$('share').onclick=async()=>{const u=stateLink(true).href;if(await put(u))notice('已复制链接 · '+clip.id+' · '+fmt+' · '+tag(frame));else window.prompt('复制当前片段链接',u)};
function toFrame(f,name,body=''){return '<button class="at" data-jump="'+f+'" title="定位到原片 '+tag(f)+'">'+icon('play')+esc(name)+'</button>'+body}
function paintDoc(){
 const p=clip,k=fmt;
 const sh=mode==='shots';
 $('showPrompt').classList.toggle('selected',!sh);$('showShots').classList.toggle('selected',sh);
 $('showPrompt').setAttribute('aria-pressed',!sh);$('showShots').setAttribute('aria-pressed',sh);
 $('switch').hidden=sh;$('copy').hidden=sh;
 $('note').textContent=sh?'镜头划分与动作节点均为我对成片的判断。':'提示词是我根据画面推断的复刻写法。';
 $$('#switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fmt===k));
 doc.className='doc '+(sh?'shotDoc':'fmt'+k);
 doc.setAttribute('aria-label',sh?'分镜与动作节点':'复刻提示词 '+k+' 版');
 const durations='<div class="docMeta"><span>原片 '+clock(p.a)+' – '+clock(p.b)+'</span><span>建议生成 '+p.gen+' 秒</span></div>';
 let parts=[durations];
 if(sh){
  for(let s of shots.filter(s=>s.a<p.b&&s.b>p.a)){
   parts.push('<div class="shotRow"><h3><b>M'+pad(s.id)+'</b> '+esc(s.title)+'</h3><p>'+esc(s.cam)+'</p>');
   s.beats.forEach(([a,t],i)=>{let end=s.beats[i+1]?.[0]??s.b;if(end<=p.a||a>=p.b)return;
    const f=Math.max(p.a,a);
    parts.push('<div class="unit point" data-pos="'+f+'">'+toFrame(f,seconds(f-p.a))+'<span>'+esc(t)+'</span></div>')});
   parts.push('</div>');
  }
 }else if(k==='D'){
  const source=compose(p,k).split('\n');let idx=0;
  parts.push('<pre class="json">');
  for(let l of source){
   if(l==='    {')parts.push('<span class="unit" data-pos="'+p.lines[idx][0]+'">');
   const m=l.match(/^(\s*)"([^"]+)": (.+)$/);
   if(m){
    let v=esc(m[3]);if(m[2]==='time')v='<button data-jump="'+p.lines[idx][0]+'">'+v+'</button>';
    parts.push(m[1]+'<em>"'+m[2]+'"</em>: '+v);
   }else parts.push(esc(l));
   if(l.startsWith('    }')){parts.push('</span>');idx++}
   parts.push('\n');
  }parts.push('</pre>');
 }else {
  const meta=k==='C'?esc(p.intro).replace(/【([^】]+)】/g,'<strong>$1</strong>'):esc(p.base);
  parts.push('<div class="scene">'+meta+'</div>');
  p.lines.forEach(([a,t,word,title,view,cam,who,axis],n)=>{
   const name=k==='A'?pad(n+1):t;
   const extra=k==='C'?'<dl>'+['画面内容','景别与构图','运镜手法','人物调度','轴线方向'].map((txt,i)=>'<div><dt>'+txt+'</dt><dd>'+esc([word,view,cam,who,axis][i])+'</dd></div>').join('')+'</dl>':'<p>'+esc(word)+'</p>';
   parts.push('<div class="unit beat" data-pos="'+a+'"><div class="beatTop">'+toFrame(a,name)+(k==='C'?'<b>'+esc(title)+'</b>':'')+'</div>'+extra+'</div>');
  });
 }
 if(!sh)parts.push('<div class="end">提示词到这里结束。'+(p.spare?'最后一拍留了 '+p.spare+' 帧剪辑余量。':'')+'</div>');
 doc.innerHTML=parts.join('');rows=$$('.unit',doc);doc.scrollTop=0;lineIdx=-1;updateLine(false);restoreCopy();
 const shTitle=sh?'分镜':'提示词';$('sync').title='播放时自动滚到对应'+shTitle; checkEdge();
}
function checkEdge(){doc.parentElement.classList.toggle('atEnd',doc.scrollTop+doc.clientHeight>=doc.scrollHeight-5)}
doc.addEventListener('scroll',checkEdge,{passive:true});
function syncNow(v){sync=v;$('sync').setAttribute('aria-pressed',sync)}
$('sync').onclick=()=>{syncNow(!sync);if(sync)scrollRow()};
doc.addEventListener('wheel',()=>{if(!film.paused)syncNow(false)},{passive:true});
doc.addEventListener('touchmove',()=>{if(!film.paused)syncNow(false)},{passive:true});
function scrollRow(){
 const el=rows[lineIdx];if(!el||!sync)return;
 const r=el.getBoundingClientRect(),d=doc.getBoundingClientRect();
 if(r.top<d.top+3||r.top>d.bottom-78||r.bottom>d.bottom-24)doc.scrollTop+=r.top-d.top-14;
}
function updateLine(auto=true){
 let i=0;for(let j=1;j<rows.length&&+rows[j].dataset.pos<=frame;j++)i=j;
 if(i===lineIdx)return;
 rows[lineIdx]?.classList.remove('active');lineIdx=i;rows[i]?.classList.add('active');
 if(auto)scrollRow();
}
function setMode(view,k=fmt){
 mode=view;fmt=k;paintDoc();if(frame>clip.a)scrollRow();route(false,film.hasAttribute('src'));
}
$('switch').onclick=e=>{const b=e.target.closest('button');if(b)setMode('prompt',b.dataset.fmt)};
$('showShots').onclick=()=>setMode('shots');$('showPrompt').onclick=()=>setMode('prompt');

function drawFrame(abs,auto=true){
 frame=clamp(Math.floor(abs),clip.a,clip.b-1);
 const rel=frame-clip.a,lim=clip.b-clip.a-1;
 $('t').textContent=clock(rel);$('seek').value=rel;$('seek').setAttribute('aria-valuetext',seconds(rel)+' 秒，'+tag(frame));
 $('meter').style.width=(100*rel/lim)+'%';
 $('frameCode').textContent=tag(frame);
 const shot=beats.find(x=>x.a<=frame&&frame<x.b);
 let at=shot.beats[0];for(let b of shot.beats)if(b[0]<=frame)at=b;
 $('action').textContent=at[1];
 $$('#strip button').forEach(b=>b.classList.toggle('hit',+b.dataset.jump===frame));
 updateLine(auto);
 if($('inspect').open)metrics(shot);
}
function reveal(){
 if(!film.hasAttribute('src')||film.readyState<2||film.seeking||want!=null)return;
 $('poster').hidden=true;$('spinner').hidden=true;
}
function setPending(){
 const id=serial;
 setTimeout(()=>{if(id===serial&&film.hasAttribute('src')&&!film.error&&(film.readyState<2||want!==null))$('spinner').hidden=false},340)
}
function loadMedia(){
 if(film.hasAttribute('src'))return;
 $('failed').hidden=true;
 film.src=media(clip);film.playbackRate=Number($('speed').value);film.load();setPending();
}
function moveToTarget(){
 if(want===null||film.readyState<1||!film.hasAttribute('src'))return;
 const f=want;want=null;
 const t=((f-clip.a)+0.36)/fps;
 if(Math.abs(film.currentTime-t)<0.0001){reveal();return}
 film.currentTime=t;
}
function pause(){playback=false;film.pause();stage.classList.remove('playing','quiet');$('play').innerHTML=icon('play');$('play').setAttribute('aria-label','播放');$('surface').setAttribute('aria-label','播放切片');clearTimeout(hideTimer);cancelAnimationFrame(tickId);if(film.cancelVideoFrameCallback&&updater)film.cancelVideoFrameCallback(updater);updater=0}
function seekTo(abs,link=true,auto=true){
 pause();want=clamp(Math.round(abs),clip.a,clip.b-1);drawFrame(want,auto);loadMedia();moveToTarget();if(link)route(false,true);
}
function sample(time){
 if(!playback||film.paused||film.seeking||!film.hasAttribute('src'))return;
 let f=Math.floor(time*fps+.0005)+clip.a;
 if(frame!==f)drawFrame(f);
}
function callback(now,meta){
 if(!playback||film.paused)return;
 sample(meta.mediaTime);updater=film.requestVideoFrameCallback(callback);
}
function tick(){
 if(!playback||film.paused)return;
 sample(film.currentTime);tickId=requestAnimationFrame(tick)
}
async function toggle(){
 if(playback||!film.paused){pause();route(false,true);return}
 if(film.ended||frame>=clip.b-1){want=clip.a;drawFrame(clip.a);doc.scrollTop=0}
 const id=serial;loadMedia();playback=true;moveToTarget();
 try{await film.play()}catch(e){if(id===serial&&e.name!=='AbortError'){pause();notice('无法播放，请点击重试或下载切片。')}}
}
function wake(){stage.classList.remove('quiet');clearTimeout(hideTimer);if(playback)hideTimer=setTimeout(()=>{if(playback&&!stage.matches(':focus-within:has(:focus-visible)'))stage.classList.add('quiet')},2200)}
film.onloadedmetadata=()=>{if(!film.hasAttribute('src'))return;film.playbackRate=Number($('speed').value);moveToTarget()};
film.onloadeddata=reveal;film.oncanplay=reveal;
film.onseeked=()=>{if(want!=null){moveToTarget();return}reveal();if(!playback&&film.hasAttribute('src')&&!film.seeking)drawFrame(clip.a+Math.floor(film.currentTime*fps+.0001))};
film.onplaying=()=>{
 if(!film.hasAttribute('src'))return;
 playback=true;reveal();stage.classList.add('playing');
 $('play').innerHTML=icon('pause');$('play').setAttribute('aria-label','暂停');$('surface').setAttribute('aria-label','暂停切片');
 wake();if(film.requestVideoFrameCallback){if(updater)film.cancelVideoFrameCallback(updater);updater=film.requestVideoFrameCallback(callback)}else{cancelAnimationFrame(tickId);tick()}
};
film.onpause=()=>{if(film.paused&&playback)pause()};
film.onended=()=>{if(loop){want=clip.a;toggle();return}pause();drawFrame(clip.b-1);route(false,true)};
film.onerror=()=>{if(!film.hasAttribute('src'))return;pause();$('spinner').hidden=true;$('failed').hidden=false};
$('retry').onclick=()=>{let x=frame;film.removeAttribute('src');film.load();seekTo(x)};
$('surface').onclick=toggle;$('play').onclick=toggle;
stage.addEventListener('pointermove',wake);stage.addEventListener('touchstart',wake,{passive:true});
$('seek').oninput=e=>seekTo(clip.a+Number(e.target.value),false);
$('seek').onchange=()=>route(false,true);
$('speed').onchange=e=>{film.defaultPlaybackRate=film.playbackRate=Number(e.target.value);$('rs').textContent=Number(e.target.value)+'×'};
$('back').onclick=()=>seekTo(frame-1);$('forth').onclick=()=>seekTo(frame+1);
$('loop').onclick=()=>{loop=!loop;film.loop=loop;$('loop').setAttribute('aria-pressed',loop);notice(loop?'循环播放本段':'循环已关闭')};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(stage.requestFullscreen)await stage.requestFullscreen();else if(film.webkitEnterFullscreen){loadMedia();await film.play();film.webkitEnterFullscreen()}else notice('此浏览器不支持全屏')}catch{notice('浏览器不允许全屏')}};
$('hot').onclick=()=>seekTo(clip.hot); 
function setClip(id,restore=null,animate=false){
 const p=byId(id);serial++;pause();clip=p;frame=p.a;want=null;
 film.removeAttribute('src');film.load();film.loop=loop;
 $('poster').src=frameURL(p);$('poster').alt='《侠客行》 · '+p.title+'　原片 Xshan-AIGC';$('poster').hidden=false;
 $('spinner').hidden=true;$('failed').hidden=true;
 $('name').textContent=p.title;$('number').textContent=p.id.slice(1);$('name').title=p.title;
 document.title=p.short+' · 侠客行｜可灵复刻提示词';
 $('origin').href=origin+'?t='+Math.floor(p.a/25);
 $('openMP4').href=media(p);$('saveCut').href=media(p);
 $('markdown').href='https://github.com/barryallen903/awesome-kling-4-5-preview-video-prompts/blob/main/studies/bamboo-chase/prompts/'+p.id+'.md';
 $('seek').max=p.b-p.a-1;$('len').textContent=clock(p.b-p.a);$('insight').textContent=p.desc;
 $('hot').querySelector('span').textContent=seconds(p.hot-p.a)+'s　'+p.hotname;
 beats=shots.filter(s=>s.b>p.a&&s.a<p.b);$('nshots').textContent=beats.length;
 $('pins').innerHTML=p.lines.slice(1).map(([a])=>'<i style="left:'+100*(a-p.a)/(p.b-p.a-1)+'%"></i>').join('');
 $('strip').innerHTML=p.pics.map((f,i)=>'<button aria-label="跳到 '+tag(f)+'，段内 '+seconds(f-p.a)+' 秒" data-jump="'+f+'" title="'+tag(f)+'" style="background-image:url(frames/'+p.id+'-strip.webp);background-position:'+i*20+'% 0"><span>'+seconds(f-p.a)+'</span></button>').join('');
 $$('#cards .clip,#menu button').forEach(b=>{let chosen=b.dataset.which===('P'+pad(p.n));b.classList.toggle('current',chosen);if(chosen)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 $('extras').hidden=p.n!==7;
 $$('#extras button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.which===p.id));
 $('testWhat').textContent=p.check;$('editWhat').textContent=p.trim;
 $('bench').innerHTML=focus.filter(f=>f[0]<p.b&&f[1]>p.a).map(([a,b,n,d,w])=>'<div>'+toFrame(Math.max(a,p.a),seconds(Math.max(a,p.a)-p.a)+'s')+'<p><b>'+esc(n)+'</b>　'+esc(d)+' '+esc(w)+'</p></div>').join('');
 paintDoc();drawFrame(p.a,false);
 if($('inspect').open)graph();
 if(restore!=null)seekTo(restore,false);
 if(animate){route(true);let y=$('studio').getBoundingClientRect().top;if(y<0||y>window.innerHeight*.5)$('studio').scrollIntoView({block:'start'})}
}
function loadRoute(){
 const u=new URL(location.href),sp=u.searchParams;
 let h=sp.get('clip')||'P09';
 if(/^\d{1,2}$/.test(h))h='P'+pad(+h);
 let p=byId(h.toUpperCase()),k=sp.get('format')?.toUpperCase();
 fmt=['A','B','C','D'].includes(k)?k:'B';mode=sp.get('view')==='shots'?'shots':'prompt';
 let f=sp.has('frame')&&/^\d+$/.test(sp.get('frame'))?Number(sp.get('frame')):null;
 if(f<p.a||f>=p.b)f=null;
 setClip(p.id,f)
}
function next(n){setClip(all[(clip.n-1+n+12)%12].id,null,true)}
$('prev').onclick=()=>next(-1);$('next').onclick=()=>next(1);
$('menu').innerHTML=all.map(p=>'<button data-which="'+p.id+'"><img loading="lazy" src="'+frameURL(p)+'" alt=""><b>'+p.id+'</b><span>'+esc(p.short)+'</span><small>'+seconds(p.b-p.a)+'s</small></button>').join('');
$('choose').onclick=()=>{pause();$('picker').showModal();$('menu').querySelector('.current')?.focus()};
$('closePick').onclick=()=>$('picker').close();$('picker').onclick=e=>{if(e.target===$('picker')){const r=$('picker').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('picker').close()}};
$('order').onclick=()=>{
 const on=$('order').getAttribute('aria-pressed')!=='true';$('order').setAttribute('aria-pressed',on);
 $$('#cards .clip').forEach((el,i)=>el.hidden=on&&![4,5,6,7,9,10].includes(i+1));
 document.querySelector('#gallery sup').textContent=on?'6 / 12':'12';
};
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-jump],[data-which]');if(!el||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
 e.preventDefault();
 if(el.hasAttribute('data-jump')){seekTo(+el.dataset.jump,true,!doc.contains(el))}
 else {if($('picker').open)$('picker').close();setClip(el.dataset.which,null,true)}
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||$('picker').open||e.target.matches('select,input,textarea,[contenteditable]'))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();seekTo(frame+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?25:1))}
 if(e.code==='Space'&&!e.target.closest('button,a,summary')){e.preventDefault();toggle()}
});
window.addEventListener('popstate',loadRoute);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});

function metrics(shot){
 $('shotInfo').textContent='M'+pad(shot.id)+'　'+shot.title+' · '+shot.cam;
 $('ft').textContent=clock(frame)+' / '+tag(frame);
 $('marker').style.left=(frame-clip.a)*100/(clip.b-clip.a-1)+'%';
 if(!window.TRACK)return;
 const [d,,,lum,st]=window.TRACK[frame];
 $('delta').textContent=d==null?'—':d.toFixed(1)+' px/帧';$('lum').textContent=lum==null?'—':lum.toFixed(1);
 $('state').textContent=st==='有效'?'':st;
}
let loadingChart=false;
function graph(){
 if(!$('inspect').open)return;
 if(!window.TRACK){
  if(loadingChart)return;
  loadingChart=true;
  const script=document.createElement('script');script.src='motion.js';
  script.onload=()=>{loadingChart=false;graph()};script.onerror=()=>{loadingChart=false;$('state').textContent='数据暂不可用'};document.head.append(script);return
 }
 const c=$('graph'),rect=c.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
 if(rect.width<2)return;
 c.width=rect.width*dpr;c.height=rect.height*dpr;
 const ctx=c.getContext('2d'),w=rect.width,h=rect.height;ctx.scale(dpr,dpr);
 const vals=window.TRACK.slice(clip.a,clip.b),X=i=>w*i/(vals.length-1);
 ctx.strokeStyle='#ffffff18';ctx.lineWidth=1;
 for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(0,i*h/4);ctx.lineTo(w,i*h/4);ctx.stroke()}
 for(let x of beats){ctx.beginPath();ctx.moveTo(X(x.a-clip.a),0);ctx.lineTo(X(x.a-clip.a),h);ctx.stroke()}
 for(const [key,clr] of [[3,'#f6ac60'],[0,'#c3f567']]){
  ctx.lineWidth=1.45;ctx.lineJoin='round';ctx.beginPath();ctx.strokeStyle=clr;
  const mx=Math.max(...vals.map(a=>a[key]??0),1);let gap=true;
  vals.forEach((v,i)=>{if(v[key]==null){gap=true;return}const y=h-7-v[key]/mx*(h-14);if(gap)ctx.moveTo(X(i),y);else ctx.lineTo(X(i),y);gap=false});ctx.stroke()
 }
 metrics(beats.find(s=>s.a<=frame&&s.b>frame))
}
$('graph').onclick=e=>{const r=e.target.getBoundingClientRect();seekTo(clip.a+Math.round((e.clientX-r.left)/r.width*(clip.b-clip.a-1)))};
$('inspect').ontoggle=graph;
new ResizeObserver(()=>{graph();checkEdge()}).observe(doc);
loadRoute();
