/* v3 layer: module-card PDF button, back button, homepage snow toggle.
   Annotation/highlight/pen, search, font scaling, dark mode, flashcards,
   games, videos and mindmap are the portal's existing wired features. */
(function(){
'use strict';
var cfg=window.V3_CONFIG||{};
function fa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
/* --- PDF/print button inside every module card --- */
function injectModulePdf(){
  document.querySelectorAll('.portal-mod-card').forEach(function(card,i){
    var actions=card.querySelector('.pmod-actions');
    if(!actions||actions.querySelector('.pdf-print-btn'))return;
    var open=card.querySelector('[data-open-mod]');
    var id=open?open.getAttribute('data-open-mod'):'';
    var num=parseInt(String(id).replace(/\D/g,''),10)||(i+1);
    var nn=(num<10?'0':'')+num;
    var a=document.createElement('a');
    a.className='pmod-btn pdf-print-btn';
    a.href='exports/'+cfg.pdfPrefix+'-ch'+nn+'.pdf';
    a.setAttribute('download','');
    a.title='دانلود و چاپ PDF مبحث '+fa(num)+' / Download module '+num+' PDF';
    a.innerHTML='<span class="lang-fa">🖨️ PDF / چاپ مبحث '+fa(num)+'</span><span class="lang-en">🖨️ Module '+num+' PDF</span>';
    actions.appendChild(a);
  });
}
/* --- back button on every page --- */
function injectBack(){
  if(document.querySelector('.v3-back-btn'))return;
  var inGames=/\/games\//.test(location.pathname);
  var isIndex=/(^|\/)(index\.html)?$/.test(location.pathname)||!!document.getElementById('portalHomeView');
  var b=document.createElement(isIndex?'button':'a');
  b.className='v3-back-btn'; b.type='button';
  b.innerHTML='<span aria-hidden="true">→</span><span>بازگشت</span><span dir="ltr" style="font-size:.82em;opacity:.75">Back</span>';
  if(isIndex){
    b.addEventListener('click',function(){
      var home=document.getElementById('goHomeBtn');
      if(home){home.click();}
      else if(location.hash&&location.hash!=='#home'){location.hash='#home';}
      else{history.back();}
    });
  }else{
    b.href=inGames?'../index.html':'index.html';
  }
  document.body.appendChild(b);
}
/* --- Christmas snow, homepage only, with toggle --- */
function initSnow(){
  if(!document.getElementById('portalHomeView'))return;
  var canvas=document.createElement('canvas');canvas.id='snowCanvas';canvas.setAttribute('aria-hidden','true');
  document.body.appendChild(canvas);
  var btn=document.createElement('button');
  btn.id='snowToggleBtn';btn.type='button';btn.className='action-pill-btn snow-toggle-btn';
  btn.title='برف کریسمس / Christmas snow';btn.innerHTML='<span>❄️</span><span class="btn-label lang-fa">برف</span><span class="btn-label lang-en">Snow</span>';
  var actions=document.querySelector('.header-actions');
  if(actions)actions.appendChild(btn);
  var key=cfg.snowKey||'v3_snow_mode',stored=null;
  try{stored=localStorage.getItem(key);}catch(e){}
  var enabled=stored?stored==='on':!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ctx=canvas.getContext('2d'),flakes=[],raf=null,W=innerWidth,H=innerHeight;
  function resize(){W=innerWidth;H=innerHeight;var d=Math.min(devicePixelRatio||1,1.5);canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);}
  function make(){flakes=[];var n=Math.min(140,Math.max(50,Math.floor(W/10)));
    for(var i=0;i<n;i++)flakes.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.35+Math.random()*1.1,drift:Math.random()*Math.PI*2,glyph:i%9===0});}
  function tick(){
    if(!enabled||!document.body.classList.contains('on-home')||document.hidden){raf=null;ctx.clearRect(0,0,W,H);return;}
    ctx.clearRect(0,0,W,H);
    flakes.forEach(function(f){
      f.y+=f.s;f.drift+=.008;f.x+=Math.sin(f.drift)*.45;
      if(f.y>H+12){f.y=-12;f.x=Math.random()*W;}
      if(f.x>W+12)f.x=-12; if(f.x<-12)f.x=W+12;
      if(f.glyph){ctx.font=(10+f.r*5)+'px serif';ctx.fillStyle='rgba(255,255,255,.92)';ctx.fillText('❄',f.x,f.y);}
      else{ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.88)';ctx.fill();}
    });
    raf=requestAnimationFrame(tick);
  }
  function sync(){btn.classList.toggle('active',enabled);btn.setAttribute('aria-pressed',enabled?'true':'false');
    canvas.style.display=enabled?'':'none';
    if(enabled&&!raf)raf=requestAnimationFrame(tick);}
  btn.addEventListener('click',function(){enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off');}catch(e){}sync();});
  addEventListener('resize',function(){resize();make();});
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  resize();make();sync();
}
function init(){injectModulePdf();injectBack();initSnow();
  new MutationObserver(function(){injectModulePdf();}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
