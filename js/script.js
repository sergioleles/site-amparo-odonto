(function(){
  var header=document.getElementById('header');
  var burger=document.getElementById('burger');
  var menu=document.getElementById('menu');

  // sticky header shadow
  var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>10);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // mobile menu
  burger.addEventListener('click',function(){
    var open=menu.classList.toggle('open');
    burger.setAttribute('aria-expanded',open);
    burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  });
  menu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
    });
  });

  // FAQ accordion
  document.querySelectorAll('.acc-q').forEach(function(q){
    q.addEventListener('click',function(){
      var open=q.getAttribute('aria-expanded')==='true';
      var panel=q.nextElementSibling;
      q.setAttribute('aria-expanded',!open);
      panel.style.maxHeight=open?null:panel.scrollHeight+'px';
    });
  });

  // scroll reveal
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
      });
    },{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  }else{
    document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
  }

  // year
  document.getElementById('year').textContent=new Date().getFullYear();
})();
