const root=document.documentElement,$=s=>document.querySelectorAll(s);
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const ar={title:document.title};
$('[data-en]').forEach(el=>el.dataset.ar=el.textContent);
$('[data-en-alt]').forEach(el=>el.dataset.arAlt=el.alt);
const langBtn=document.getElementById('lang'),themeBtn=document.getElementById('theme');
function setLang(l){
  const en=l==='en';root.lang=l;root.dir=en?'ltr':'rtl';
  $('[data-en]').forEach(el=>el.textContent=el.dataset[en?'en':'ar']);
  $('[data-en-alt]').forEach(el=>el.alt=el.dataset[en?'enAlt':'arAlt']);
  document.title=en?'Osama AbuReesh | AI and software developer':ar.title;
  langBtn.textContent=en?'ع':'EN';langBtn.setAttribute('aria-label',en?'ع: التبديل إلى العربية':'EN: Switch to English');
  label();
}
function label(){
  const dark=root.dataset.theme==='dark';
  themeBtn.setAttribute('aria-pressed',dark);
  themeBtn.setAttribute('aria-label',root.lang==='en'?'Dark mode':'الوضع الداكن');
}
langBtn.onclick=()=>{const l=root.lang==='ar'?'en':'ar';store('lang',l);setLang(l)};
themeBtn.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';store('theme',root.dataset.theme);label()};
setLang(store('lang')==='en'?'en':'ar');

root.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
$('.reveal').forEach(el=>io.observe(el));
const box=document.getElementById('box'),big=box.querySelector('img');
$('.zoom').forEach(a=>a.onclick=e=>{e.preventDefault();big.src=a.href;big.alt=a.querySelector('img').alt;box.showModal()});
box.onclick=e=>{if(e.target===box)box.close()};

const menu=document.getElementById('menu'),nav=document.getElementById('nav');
const openMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>openMenu(!nav.classList.contains('open'));
$('#nav a').forEach(a=>a.addEventListener('click',()=>openMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){openMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))openMenu(false)});

const spy=new IntersectionObserver(es=>es.forEach(e=>{const a=document.querySelector(`#nav a[href="#${e.target.id}"]`);if(a)e.isIntersecting?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}),{rootMargin:'-45% 0px -50%'});
$('main section[id]').forEach(s=>spy.observe(s));
document.getElementById('copy').onclick=async e=>{const m=e.currentTarget.dataset.mail,en=root.lang==='en';let t;try{await navigator.clipboard.writeText(m);t=en?'Copied':'تم النسخ'}catch(x){t=m}document.getElementById('status').textContent=t};
