(() => {
  const menu=document.querySelector('.menu-button');const nav=document.querySelector('.nav-links');
  if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}
  const dialog=document.querySelector('.lightbox');const dialogImg=dialog?.querySelector('img');
  document.querySelectorAll('.evidence figure').forEach(fig=>fig.addEventListener('click',()=>{const img=fig.querySelector('img');if(dialog&&dialogImg&&img){dialogImg.src=img.src;dialogImg.alt=img.alt;dialog.showModal();}}));
  dialog?.querySelector('.lightbox-close')?.addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
})();