document.querySelectorAll('nav button').forEach(function(b){b.onclick=function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!='true')}});
document.querySelectorAll('.slider').forEach(function(s){var a=s.querySelectorAll('.slide'),d=s.querySelector('.dots'),i=0,t,paused=false;
function go(n){a[i].classList.remove('on');d.children[i].classList.remove('on');i=n;a[i].classList.add('on');d.children[i].classList.add('on')}
a.forEach(function(x,n){var k=document.createElement('button');k.type='button';k.setAttribute('aria-label','Slide '+(n+1));k.onclick=function(){go(n);start()};d.appendChild(k)});
d.children[0].classList.add('on');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var p=document.createElement('button');p.type='button';p.className='pause';p.textContent='Pause';p.onclick=function(){paused=!paused;p.textContent=paused?'Play':'Pause';start()};d.appendChild(p)}
function start(){clearInterval(t);if(!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){if(!s.matches(':hover')&&!s.querySelector(':focus-visible'))go((i+1)%a.length)},5000)}
start()});
