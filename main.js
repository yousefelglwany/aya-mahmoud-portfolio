(function(){
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var body = document.body;
var h = document.getElementById('heroTitle');
var i = 0;
function splitNode(node){
Array.prototype.slice.call(node.childNodes).forEach(function(n){
if(n.nodeType === 3){
var frag = document.createDocumentFragment();
n.textContent.split(/(\s+)/).forEach(function(part){
if(!part) return;
if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(' ')); return; }
var w = document.createElement('span'); w.className = 'w';
var s = document.createElement('span'); s.textContent = part;
s.style.transitionDelay = (0.75 + i * 0.06) + 's'; i++;
w.appendChild(s); frag.appendChild(w);
});
n.parentNode.replaceChild(frag, n);
} else if(n.nodeType === 1){ splitNode(n); }
});
}
if(!reduce) splitNode(h);
var seen = document.documentElement.classList.contains('seen');
function start(){ if(body.classList.contains('ready')) return; body.classList.add('ready'); try{ sessionStorage.setItem('ayaSeen','1'); }catch(e){} setTimeout(playChat, (reduce || seen) ? 900 : 2000); }
if(reduce){ start(); }
else if(seen){ requestAnimationFrame(start); }
else if(document.readyState === 'complete'){ setTimeout(start, 900); }
else { window.addEventListener('load', function(){ setTimeout(start, 700); }); setTimeout(start, 2200); }
var played = false;
function playChat(){
if(played) return; played = true;
var b = document.querySelectorAll('#chat .bubble');
var typing = document.getElementById('typing');
if(reduce){ b.forEach(function(x){ x.classList.add('in'); }); return; }
var t = 0;
[0,1,2].forEach(function(k){ t += 900; setTimeout(function(){ b[k].classList.add('in'); }, t); });
setTimeout(function(){ typing.classList.add('show'); }, t + 600);
setTimeout(function(){ typing.classList.remove('show'); b[3].classList.add('in'); }, t + 2000);
}
var els = document.querySelectorAll('[data-reveal]');
if('IntersectionObserver' in window && !reduce){
var io = new IntersectionObserver(function(entries){
entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
els.forEach(function(el){ io.observe(el); });
} else { els.forEach(function(el){ el.classList.add('in'); }); }
var nav = document.getElementById('nav'), fab = document.getElementById('fab');
function onScroll(){
var y = window.scrollY;
nav.classList.toggle('scrolled', y > 30);
fab.classList.toggle('show', y > window.innerHeight * 0.8);
}
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
var btn = document.getElementById('menuBtn');
var sheet = document.getElementById('sheet');
var backdrop = document.getElementById('backdrop');
var label = btn ? btn.querySelector('.dock-label') : null;
var root = document.documentElement;
function isOpen(){ return root.classList.contains('sheet-open'); }
function setMenu(open, restore){
if(!btn) return;
root.classList.toggle('sheet-open', open);
btn.setAttribute('aria-expanded', open ? 'true' : 'false');
btn.setAttribute('aria-label', open ? btn.dataset.close : btn.dataset.open);
if(label) label.textContent = open ? label.dataset.close : label.dataset.open;
sheet.setAttribute('aria-hidden', open ? 'false' : 'true');
root.style.overflow = open ? 'hidden' : '';
if(open){ var f = sheet.querySelector('a'); if(f) setTimeout(function(){ f.focus({preventScroll:true}); }, 250); }
else if(restore){ btn.focus(); }
}
if(btn){
btn.addEventListener('click', function(){ setMenu(!isOpen(), true); });
backdrop.addEventListener('click', function(){ setMenu(false, true); });
sheet.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); });
document.addEventListener('keydown', function(e){
if(!isOpen()) return;
if(e.key === 'Escape'){ setMenu(false, true); }
if(e.key === 'Tab'){
var f = [btn].concat(Array.prototype.slice.call(sheet.querySelectorAll('a')));
var first = f[0], last = f[f.length-1];
if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
}
});
var y0 = null;
sheet.addEventListener('touchstart', function(e){ y0 = sheet.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
sheet.addEventListener('touchmove', function(e){ if(y0 !== null && e.touches[0].clientY - y0 > 70){ y0 = null; setMenu(false); } }, { passive: true });
window.addEventListener('resize', function(){ if(window.innerWidth > 860 && isOpen()) setMenu(false); });
}
var row = document.querySelector('.logo-row');
if(row){ var cl = row.cloneNode(true); cl.setAttribute('aria-hidden','true'); row.parentNode.appendChild(cl); }
var ds = document.querySelectorAll('.faq details');
ds.forEach(function(d){ d.addEventListener('toggle', function(){ if(d.open) ds.forEach(function(o){ if(o !== d) o.open = false; }); }); });
document.getElementById('yr').textContent = new Date().getFullYear();
})();
