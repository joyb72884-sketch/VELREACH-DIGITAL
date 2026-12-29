
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{nav.classList.toggle('open');menuButton.innerHTML=nav.classList.contains('open')?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';});}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
document.querySelectorAll('[data-copy]').forEach(link=>link.addEventListener('click',async e=>{e.preventDefault();try{await navigator.clipboard.writeText(link.dataset.copy);link.textContent='✓ Copied';setTimeout(()=>link.textContent='▢ Copy Email',1600);}catch{location.href='mailto:'+link.dataset.copy;}}));
const form=document.getElementById('leadForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello Velreach Digital,%0A%0AName: ${encodeURIComponent(d.get('name'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0ABusiness: ${encodeURIComponent(d.get('business'))}%0AService: ${encodeURIComponent(d.get('service'))}%0AGoal: ${encodeURIComponent(d.get('message'))}`;window.open('https://wa.me/919875729568?text='+msg,'_blank','noopener');});}
