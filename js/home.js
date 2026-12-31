// thousandmiles.app home page: the seven Signals, the four mornings and the sideways day.
// Without this file every Signal shows, and the day still scrolls by hand.
(function(){
 var $=function(i){return document.getElementById(i)},all=function(q,r){return [].slice.call((r||document).querySelectorAll(q))},calm=matchMedia("(prefers-reduced-motion:reduce)").matches,B=calm?"auto":"smooth";
 var tabs=all('.n-tabs button'),pan=all('.n-panel');
 function pick(i){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});pan.forEach(function(p,j){p.hidden=j!==i});var t=tabs[i],r=t.parentNode;r.scrollTo({left:t.offsetLeft-r.offsetLeft-r.clientWidth/2+t.offsetWidth/2,behavior:B})}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(i)});t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var n=(i+d+tabs.length)%tabs.length;pick(n);tabs[n].focus()}})});
 var Z=[["Rest today","A rest day suits it: sleep, good food and plenty of water help when you're run down.","#8D90E0","#C9B8F0","#6867DA","10%"],["Take a lighter day","You slept well, but your body may still be recovering. A walk, an easy ride or a rest day suits today.","#E3C766","#F6D9A6","#B39014","36%"],["Good to go","You slept well and your body looks as usual, but your training has been a little busier than usual. Train as you planned.","#6CC9BC","#BFE3C6","#0DA797","60%"],["Good day for a big effort","You slept well, your body looks recovered and your training has been steady. If you've been saving a harder or longer session, today suits it.","#8DBB72","#F3C27E","#7BA862","82%"]];
 var td=$('n-today'),zb=all('.n-z button');
 zb.forEach(function(b){b.addEventListener('click',function(){var z=Z[+b.dataset.z];$('n-zh').textContent=z[0];$('n-zp').textContent=z[1];['--g','--g2','--b','--at'].forEach(function(k,i){td.style.setProperty(k,z[i+2])});zb.forEach(function(y){y.setAttribute('aria-pressed',y===b)})})});
 var row=$('n-row'),day=$('n-day'),pills=$('n-hours'),hs=all('.n-h',row),hb=all('#n-hours button'),cur=0,want=null;
 function off(i){return hs[i].offsetLeft-hs[0].offsetLeft}
 function end(){return Math.max(0,row.scrollWidth-row.clientWidth)}
 // where slide i can really stop: on a wide screen the last few share the end
 function stop(i){return Math.min(off(i),end())}
 function follow(){var b=hb[cur].getBoundingClientRect(),p=pills.getBoundingClientRect();pills.scrollTo({left:pills.scrollLeft+b.left-p.left-(p.width-b.width)/2,behavior:calm?'auto':'smooth'})}
 function paint(){var x=row.scrollLeft,e=end(),was=cur;cur=0;hs.forEach(function(h,i){if(off(i)-60<=x)cur=i});if(e>0&&x>=e-4)cur=hs.length-1;if(want!==null)cur=want;var h=hs[cur];day.style.setProperty('--sky',h.dataset.sky);day.classList.toggle('nt',h.hasAttribute('data-nt'));hb.forEach(function(b,i){if(i===cur)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});$('n-prev').disabled=x<=4;$('n-next').disabled=x>=e-4;if(cur!==was)follow()}
 function go(i){want=i;row.scrollTo({left:stop(i),behavior:B});paint()}
 function step(d){var x=want===null?row.scrollLeft:stop(want),n=hs.length,i;if(d>0){for(i=0;i<n;i++)if(stop(i)>x+4)break;if(i>=n||stop(i)>=end()-4)i=n-1}else{for(i=n-1;i>0;i--)if(stop(i)<x-4)break}go(i)}
 function free(){want=null}
 ['touchstart','pointerdown'].forEach(function(k){row.addEventListener(k,free,{passive:true})});row.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY))free()},{passive:true});
 row.addEventListener('scroll',paint,{passive:true});hb.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.h)})});
 $('n-prev').addEventListener('click',function(){step(-1)});$('n-next').addEventListener('click',function(){step(1)});
 row.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
 addEventListener('resize',paint);
 pick(0);paint();
})();
