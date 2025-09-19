(() => {
  const slider = document.querySelector('[data-slider]');
  if(!slider) return;
  const slidesContainer = slider.querySelector('[data-slides]');
  const slideEls = Array.from(slidesContainer.querySelectorAll('.slide'));
  const dotsContainer = slider.querySelector('[data-dots]');
  const prevBtn = slider.querySelector('[data-prev]');
  const nextBtn = slider.querySelector('[data-next]');
  let index = 0; let timerId = null; const intervalMs = 5000;

  function update(activeIndex){
    slideEls.forEach((el,i)=>{
      el.classList.toggle('is-active', i === activeIndex);
      el.setAttribute('aria-hidden', String(i !== activeIndex));
    });
    dotsContainer.querySelectorAll('button').forEach((dot,i)=>{
      dot.setAttribute('aria-current', String(i===activeIndex));
    });
  }

  function go(to){
    index = (to + slideEls.length) % slideEls.length;
    update(index);
  }

  function start(){
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stop();
    timerId = setInterval(()=> go(index+1), intervalMs);
  }
  function stop(){ if(timerId){ clearInterval(timerId); timerId = null; } }

  // Dots
  slideEls.forEach((_,i)=>{
    const b = document.createElement('button');
    b.className = 'dot';
    b.type = 'button';
    b.setAttribute('aria-label', `Go to slide ${i+1}`);
    b.addEventListener('click',()=>{ go(i); start(); });
    dotsContainer.appendChild(b);
  });

  prevBtn?.addEventListener('click', ()=>{ go(index-1); start(); });
  nextBtn?.addEventListener('click', ()=>{ go(index+1); start(); });
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  // Keyboard
  slider.addEventListener('keydown', (e)=>{
    if(e.key==='ArrowLeft'){ e.preventDefault(); go(index-1); start(); }
    if(e.key==='ArrowRight'){ e.preventDefault(); go(index+1); start(); }
  });

  update(index);
  start();
})();


