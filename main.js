(function(){
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open');b.setAttribute('aria-expanded',false)})});

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});

  function count(el){
    var end=parseFloat(el.dataset.count),t0=null,dur=1800;
    function step(t){t0=t0||t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(end*e);if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('[data-count]').forEach(count);co.unobserve(e.target)}})},{threshold:.5});
  co.observe(document.getElementById('stats'));

  // project filters
  var fb=document.querySelectorAll('#filters button'),cards=document.querySelectorAll('#projects>[data-c]');
  fb.forEach(function(btn){btn.addEventListener('click',function(){
    fb.forEach(function(x){x.classList.remove('on')});btn.classList.add('on');
    cards.forEach(function(c){var show=btn.dataset.f==='all'||c.dataset.c===btn.dataset.f;c.style.display=show?'':'none';
      if(show){c.classList.remove('pop');void c.offsetWidth;c.classList.add('in');c.classList.add('pop')}});
  })});

  // testimonials
  var tr=document.querySelector('.track'),n=tr.children.length,i=0,dots=document.getElementById('dots'),timer;
  for(var k=0;k<n;k++){(function(k){var d=document.createElement('i');d.addEventListener('click',function(){go(k,true)});dots.appendChild(d)})(k)}
  function go(x,user){i=(x+n)%n;tr.style.transform='translateX(-'+i*100+'%)';[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===i)});if(user)restart()}
  function restart(){clearInterval(timer);timer=setInterval(function(){go(i+1)},6000)}
  document.getElementById('next').onclick=function(){go(i+1,true)};
  document.getElementById('prev').onclick=function(){go(i-1,true)};
  go(0);restart();
})();
