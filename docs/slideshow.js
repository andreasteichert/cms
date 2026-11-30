(()=>{
 const root=document.querySelector('.hero-image');
 if (!root || root.dataset.slideshow !== 'enabled') return;
 const slides=[...root.querySelectorAll('.hero-slide')], buttons=[...root.querySelectorAll('[data-slide]')],label=root.querySelector('.industry-label'),toggle=root.querySelector('.slide-toggle');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,paused=reduced.matches,timer;
 function show(i){index=i;slides.forEach((slide,n)=>{slide.classList.toggle('active',n===i);slide.setAttribute('aria-hidden',String(n!==i));});buttons.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===i)));label.textContent=slides[i].dataset.industry;}
 function sync(){clearInterval(timer);toggle.textContent=paused?'Abspielen':'Pause';toggle.setAttribute('aria-label',paused?'Slideshow abspielen':'Slideshow pausieren');if(!paused&&!document.hidden)timer=setInterval(()=>show((index+1)%slides.length),6500);}
 buttons.forEach(button=>button.addEventListener('click',()=>{paused=true;show(Number(button.dataset.slide));sync();}));
 toggle.addEventListener('click',()=>{paused=!paused;sync();});
 document.addEventListener('visibilitychange',sync);
 root.addEventListener('mouseenter',()=>clearInterval(timer));root.addEventListener('mouseleave',sync);
 root.addEventListener('focusin',()=>clearInterval(timer));root.addEventListener('focusout',()=>{if(!root.contains(document.activeElement))sync();});
 reduced.addEventListener('change',()=>{paused=reduced.matches;sync();});
 show(0);sync();
})();
