(function(){
 const el=document.getElementById('intro');if(!el)return;
 const end=()=>{el.classList.add('done');document.body.style.overflow=''};
 let seen=false;try{seen=sessionStorage.getItem('pp_intro')}catch(e){}
 if(seen||matchMedia('(prefers-reduced-motion: reduce)').matches){end();return}
 try{sessionStorage.setItem('pp_intro','1')}catch(e){}
 document.body.style.overflow='hidden';
 el.querySelector('.intro-skip').addEventListener('click',end);
 setTimeout(end,3300);
})();
