(function(){
var d=document,w=window,bar=d.querySelector('.progress span'),top=d.querySelector('.to-top');
var art=d.querySelector('article');
var heads=[].slice.call(d.querySelectorAll('article section[id] > h2, article h2[id]'));
var links=[].slice.call(d.querySelectorAll('.outline a[href^="#"]'));
var fab=null,sheet=null;
if(heads.length>=3){
 fab=d.createElement('button');fab.className='toc-fab';fab.type='button';fab.textContent='목차';fab.setAttribute('aria-expanded','false');
 sheet=d.createElement('nav');sheet.className='toc-sheet outline';sheet.hidden=true;sheet.setAttribute('aria-label','목차');
 var src=d.querySelector('.outline');
 sheet.innerHTML=src?src.innerHTML:'<ol>'+heads.map(function(h){var id=h.id||h.parentNode.id;return '<li><a href="#'+id+'">'+h.textContent+'</a></li>'}).join('')+'</ol>';
 d.body.appendChild(fab);d.body.appendChild(sheet);
 fab.onclick=function(){sheet.hidden=!sheet.hidden;fab.setAttribute('aria-expanded',String(!sheet.hidden))};
 sheet.addEventListener('click',function(e){if(e.target.tagName==='A')sheet.hidden=true});
 links=links.concat([].slice.call(sheet.querySelectorAll('a[href^="#"]')));
}
function onScroll(){
 var y=w.scrollY,h=d.documentElement.scrollHeight-w.innerHeight;
 if(bar&&art)bar.style.width=(h>0?Math.min(100,y/h*100):0)+'%';
 var s=y>600;if(top)top.classList.toggle('show',s);if(fab)fab.classList.toggle('show',s);
 if(heads.length){var cur='';heads.forEach(function(x){if(x.getBoundingClientRect().top<120)cur=x.id||x.parentNode.id});
  links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
}
w.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(top)top.onclick=function(){w.scrollTo({top:0,behavior:'smooth'})};
var sb=d.querySelector('.search-btn'),sp=d.querySelector('.search-panel'),q=d.getElementById('q'),out=d.querySelector('.search-results'),idx=null;
if(sb){sb.onclick=function(){sp.hidden=!sp.hidden;sb.setAttribute('aria-expanded',String(!sp.hidden));if(!sp.hidden){q.focus();if(!idx)fetch('/search-index.json').then(function(r){return r.json()}).then(function(j){idx=j;run()})}}}
function esc(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function run(){if(!idx||!q)return;var v=q.value.trim().toLowerCase();if(!v){out.innerHTML='';return}
 var ws=v.split(/\s+/),r=idx.filter(function(a){var t=(a.t+' '+a.c).toLowerCase();return ws.every(function(x){return t.indexOf(x)>=0})}).slice(0,12);
 out.innerHTML=r.length?r.map(function(a){return '<li><a href="'+a.u+'"><small>'+esc(a.c)+'</small>'+esc(a.t)+'</a></li>'}).join(''):'<li>검색 결과가 없습니다.</li>'}
if(q)q.addEventListener('input',run);
d.addEventListener('keydown',function(e){if(e.key==='Escape'){if(sp)sp.hidden=true;if(sheet)sheet.hidden=true}});
})();
