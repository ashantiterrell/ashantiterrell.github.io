document.documentElement.classList.add('js');
const menu = document.getElementById('menu');
const links = document.getElementById('links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&links.classList.contains('open')){closeMenu();menu.focus();}});
const themeButton=document.getElementById('theme');
const preference=window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme(value){document.documentElement.dataset.theme=value;themeButton.setAttribute('aria-pressed',String(value==='dark'));themeButton.textContent=value==='dark'?'Light mode':'Dark mode';}
let saved;try{saved=localStorage.getItem('portfolio-theme');}catch(e){}
applyTheme(saved==='dark'||saved==='light'?saved:preference.matches?'dark':'light');
themeButton.hidden=false;
themeButton.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('portfolio-theme',next);}catch(e){}});
