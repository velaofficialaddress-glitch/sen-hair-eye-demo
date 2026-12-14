// SEN hair & eye — demo script
(function(){
  // drawer
  var d=document.querySelector('.drawer');
  document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(){d.classList.add('open');b.setAttribute('aria-expanded','true')})});
  document.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',function(){d.classList.remove('open')})});

  // reveal
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}

  // menu tabs
  var tabs=document.querySelectorAll('.tabs button');
  function show(id){
    tabs.forEach(function(t){t.setAttribute('aria-selected',t.dataset.tab===id?'true':'false')});
    document.querySelectorAll('.panel').forEach(function(p){p.hidden=p.id!==id});
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){show(t.dataset.tab);history.replaceState(null,'','#'+t.dataset.tab)})});
  if(tabs.length){show(location.hash==='#eye'?'eye':'hair')}

  // demo reserve buttons: show note instead of leaving
  document.querySelectorAll('[data-demo]').forEach(function(a){a.addEventListener('click',function(e){
    e.preventDefault();
    var s=a.querySelector('small');
    if(s)s.textContent='デモのため移動しません。本番はホットペッパー等の予約URLに差し替えます';
  })});

  // hero strands: wavy (くせ毛) -> straight (縮毛矯正)
  var svg=document.querySelector('.strands');
  if(svg){
    var N=17,paths=[],W=400,H=600;
    for(var i=0;i<N;i++){
      var p=document.createElementNS('http://www.w3.org/2000/svg','path');
      if(i===8)p.setAttribute('class','c');
      svg.appendChild(p);paths.push(p);
    }
    var label=document.querySelector('[data-state]');
    function draw(a){ // a: 1 = wavy, 0 = straight
      for(var i=0;i<N;i++){
        var x0=40+i*(W-80)/(N-1),d='M'+x0.toFixed(1)+' 20';
        var ph=i*.9,amp=(10+ (i%3)*5)*a;
        for(var y=20;y<=H-20;y+=12){
          var k=(y-20)/(H-40); // more frizz toward ends
          var x=x0+Math.sin(y/26+ph)*amp*(.35+k)+Math.sin(y/9+ph*2)*amp*.25*k;
          d+=' L'+x.toFixed(1)+' '+y;
        }
        paths[i].setAttribute('d',d);
      }
      if(label)label.textContent=a>.5?'BEFORE':'AFTER';
    }
    var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var start=null,a=1;
    function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
    function loop(ts){
      if(!start)start=ts;
      var t=((ts-start)/1000)%7; // 0-7s cycle
      if(t<1.2)a=1; else if(t<3.6)a=1-ease((t-1.2)/2.4); else if(t<6.2)a=0; else a=ease((t-6.2)/.8);
      draw(a);requestAnimationFrame(loop);
    }
    if(reduce)draw(0);else requestAnimationFrame(loop);
  }
})();
