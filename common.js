function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
var __tt=null;
function toast(m,ms){
  var t=$('#toast'); if(!t) return;
  t.textContent=m; t.classList.add('on');
  clearTimeout(__tt); __tt=setTimeout(function(){t.classList.remove('on')},ms||2300);
}

/* ---- 跨站共享状态：localStorage + URL 参数 st 传递（兼容独立域名/子域） ---- */
var ST_KEY='__st';
function stAll(){ try{ return JSON.parse(localStorage.getItem(ST_KEY)||'{}') }catch(e){ return {} } }
function stSave(o){ try{ localStorage.setItem(ST_KEY,JSON.stringify(o)) }catch(e){} }
function b64e(s){ try{ return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'') }catch(e){ return '' } }
function b64d(s){ try{ s=String(s).replace(/-/g,'+').replace(/_/g,'/'); return decodeURIComponent(escape(atob(s))) }catch(e){ return '' } }
function stPack(){ return b64e(JSON.stringify(stAll())) }
function stMerge(code){
  if(!code) return;
  var inc=null; try{ inc=JSON.parse(b64d(code)) }catch(e){ return }
  if(!inc||typeof inc!=='object') return;
  var o=stAll(); for(var k in inc){ o[k]=inc[k] } stSave(o);
}
function store(k,v){
  var o=stAll();
  if(v===undefined){ var x=o[k]; return x===undefined?null:x }
  o[k]=v; stSave(o);
}
function wipe(keys){
  var o=stAll();
  if(keys&&keys.length){ (keys).forEach(function(k){ delete o[k] }) }
  else { o={} }
  stSave(o);
}
/* 带状态跳转（跨站也能把进度带过去） */
function go(url){
  try{
    var u=new URL(url,location.href);
    if(u.protocol==='http:'||u.protocol==='https:'){
      var st=stPack(); if(st) u.searchParams.set('st',st);
      location.href=u.toString(); return;
    }
    location.href=url;
  }catch(e){ location.href=url }
}
/* 载入时吸收 URL 里的状态 */
(function(){
  var m=location.search.match(/[?&]st=([^&]+)/);
  if(m) stMerge(m[1]);
})();
/* 跨站 <a> 点击时自动附带状态 */
document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a'):null; if(!a) return;
  var h=a.getAttribute('href')||'';
  if(!/^https?:\/\//i.test(h)) return;
  try{
    var u=new URL(h);
    if(u.hostname===location.hostname) return;
    var st=stPack(); if(st) u.searchParams.set('st',st);
    a.setAttribute('href',u.toString());
  }catch(err){}
},true);

function nowClock(){
  var d=new Date();
  function p(n){return n<10?'0'+n:''+n}
  return p(d.getHours())+':'+p(d.getMinutes());
}
setInterval(function(){
  var c=$('#clock'); if(c) c.textContent=nowClock();
},20000);
document.addEventListener('DOMContentLoaded',function(){
  var c=$('#clock'); if(c) c.textContent=nowClock();
});

/* netlify-badge-killer：去掉托管平台注入的浮动水印 */
(function(){
  function drop(n){
    try{
      if(!n||n.nodeType!==1) return;
      var t=(n.tagName||'').toUpperCase();
      if(t==='SCRIPT'&&String(n.getAttribute('src')||'').indexOf('/.netlify/')>-1){n.remove();return;}
      if(t==='IFRAME'){
        var sr=String(n.getAttribute('srcdoc')||'');
        if(sr.indexOf('nl-badge')>-1||sr.indexOf('nl-mini')>-1||sr.indexOf('nl-pop')>-1){n.remove();return;}
      }
      if(n.id==='netlify-badge'){n.remove();}
    }catch(e){}
  }
  new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)drop(a[j]);}
  }).observe(document.documentElement,{childList:true,subtree:true});
  setInterval(function(){
    var e=document.querySelectorAll('iframe,script,#netlify-badge');
    for(var i=0;i<e.length;i++)drop(e[i]);
  },1200);
})();
