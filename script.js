(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var links=[].slice.call(document.querySelectorAll('nav ul a[href^="#"]'));
var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
var up=document.getElementById('up');
function onScroll(){
  var y=window.scrollY+130,cur=-1;
  secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});
  links.forEach(function(a,i){a.classList.toggle('active',i===cur)});
  up.classList.toggle('show',window.scrollY>700);
}
var bar=document.getElementById('bar');
function prog(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%'}
addEventListener('scroll',function(){onScroll();prog()},{passive:true});onScroll();prog();
document.querySelectorAll('.filters button').forEach(function(b){b.onclick=function(){
  document.querySelectorAll('.filters button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  document.querySelectorAll('.proj').forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.cat.split(' ').indexOf(b.dataset.f)>-1)});
}});
up.onclick=function(){scrollTo({top:0,behavior:rm?'auto':'smooth'})};
function countUp(el){var end=+el.dataset.n,dec=+(el.dataset.d||0),suf=el.dataset.s||'',t0=null;
  function f(t){t0=t0||t;var k=Math.min((t-t0)/1200,1);el.textContent=(end*k).toFixed(dec)+suf;if(k<1)requestAnimationFrame(f)}
  requestAnimationFrame(f)}
if('IntersectionObserver' in window&&!rm){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll('section > *, .stats').forEach(function(el){el.classList.add('rv');io.observe(el)});
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);io2.unobserve(e.target)}})},{threshold:.6});
  document.querySelectorAll('.stats b').forEach(function(el){io2.observe(el)});
}
})();
