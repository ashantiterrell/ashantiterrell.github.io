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

/* Optional read-aloud accessibility toolbar */
(()=>{
 const main=document.querySelector('main'); if(!main)return;
 const bar=document.createElement('section'); bar.className='reader-toolbar'; bar.setAttribute('aria-label','Read aloud accessibility');
 bar.innerHTML=`<div class="reader-inner"><strong>🔊 Read aloud</strong><div class="reader-controls"><button type="button" data-reader="read">Read page</button><button type="button" data-reader="pause" disabled>Pause</button><button type="button" data-reader="resume" disabled>Resume</button><button type="button" data-reader="stop" disabled>Stop</button><label>Reading speed <select aria-label="Reading speed"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label></div><p role="status" class="reader-status">Listen to the written content on this page.</p></div>`;
 const widget=document.createElement('aside');widget.className='access-widget';widget.setAttribute('aria-label','Accessibility tools');
 const toggle=document.createElement('button');toggle.type='button';toggle.className='access-toggle';toggle.setAttribute('aria-label','Accessibility tools');toggle.innerHTML='<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2"/><path d="M4 8l8 2 8-2M12 10v5m0 0-4 6m4-6 4 6"/></svg>' ;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','access-panel');
 bar.id='access-panel';bar.hidden=true;widget.append(bar,toggle);document.querySelector('nav').append(widget);
 toggle.onclick=()=>{bar.hidden=!bar.hidden;toggle.setAttribute('aria-expanded',String(!bar.hidden));};
 widget.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bar.hidden){bar.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();}});
 const prefs=document.createElement('div');prefs.className='access-prefs';prefs.innerHTML=`<h3>Reading preferences</h3><label>Text size <select id="access-size"><option value="normal">Default</option><option value="large">Large</option><option value="larger">Extra large</option></select></label><label><input type="checkbox" id="access-contrast"> High contrast</label><label><input type="checkbox" id="access-font"> Reading-friendly font</label><label><input type="checkbox" id="access-motion"> Reduce animations</label><button type="button" id="access-reset">Reset preferences</button>`;bar.append(prefs);
 const root=document.documentElement;const fields=['size','contrast','font','motion'];
 function applyPrefs(){for(const key of fields){const el=prefs.querySelector('#access-'+key);root.dataset['access'+key[0].toUpperCase()+key.slice(1)]=key==='size'?el.value:String(el.checked);}try{localStorage.setItem('sakura-access',JSON.stringify(fields.map(key=>root.dataset['access'+key[0].toUpperCase()+key.slice(1)])));}catch(e){}}
 try{const values=JSON.parse(localStorage.getItem('sakura-access'));if(Array.isArray(values))fields.forEach((key,i)=>{const el=prefs.querySelector('#access-'+key);if(key==='size')el.value=['normal','large','larger'].includes(values[i])?values[i]:'normal';else el.checked=values[i]==='true';});}catch(e){}
 prefs.addEventListener('change',applyPrefs);prefs.querySelector('#access-reset').onclick=()=>{fields.forEach(key=>{const el=prefs.querySelector('#access-'+key);if(key==='size')el.value='normal';else el.checked=false;});applyPrefs();};applyPrefs();
  const status=bar.querySelector('[role=status]'), speed=bar.querySelector('.reader-controls select'), buttons=[...bar.querySelectorAll('[data-reader]')];
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){buttons.forEach(b=>b.disabled=true);speed.disabled=true;status.textContent='Read aloud is not supported in this browser. Your device’s screen reader may still be used.';return;}
 const synth=window.speechSynthesis;let chunks=[],index=0,token=0,current=null,state='idle';
 function update(s,message){state=s;buttons[0].disabled=s!=='idle';buttons[1].disabled=s!=='reading';buttons[2].disabled=s!=='paused';buttons[3].disabled=s==='idle';speed.disabled=s!=='idle';status.textContent=message;}
 function stop(message='Reading stopped.'){token++;synth.cancel();current=null;update('idle',message);}
 function next(t){if(t!==token)return;if(index>=chunks.length){current=null;update('idle','Finished reading.');return;}current=new SpeechSynthesisUtterance(chunks[index]);current.lang=document.documentElement.lang||'en-US';current.rate=Number(speed.value);current.onend=()=>{if(t!==token)return;index++;next(t);};current.onerror=()=>{if(t===token)stop('Reading could not continue. Please try again or use your device’s screen reader.');};synth.speak(current);}
 function start(){stop();const clone=main.cloneNode(true);clone.querySelectorAll('[aria-hidden="true"], [hidden], script, style, button, .actions').forEach(e=>e.remove());const blocks=[...clone.querySelectorAll('h1,h2,h3,h4,p,li,figcaption,tr,dt,dd')].filter(e=>!e.querySelector('h1,h2,h3,h4,p,li,figcaption,tr,dt,dd'));chunks=blocks.flatMap(e=>{const text=(e.tagName==='TR'?[...e.cells].map(c=>c.textContent.trim()).join('. '):e.textContent).replace(/\s+/g,' ').trim();return text.match(/.{1,220}(?:\s|$)|\S+/g)||[];}).filter(Boolean);if(!chunks.length){status.textContent='No readable text found.';return;}index=0;update('reading','Reading page aloud…');next(token);}
 buttons[0].onclick=start;buttons[1].onclick=()=>{if(state==='reading'){synth.pause();update('paused','Reading paused.');}};buttons[2].onclick=()=>{if(state==='paused'){synth.resume();update('reading','Reading page aloud…');}};buttons[3].onclick=()=>stop();window.addEventListener('pagehide',()=>{token++;synth.cancel();});
})();
;(()=>{const select=document.querySelector('#role-filter');if(!select)return;const cards=[...document.querySelectorAll('.role-cards [data-role]')];const status=document.querySelector('#role-status');select.addEventListener('change',()=>{let count=0;for(const card of cards){card.hidden=select.value!=='all'&&!card.dataset.role.split(' ').includes(select.value);if(!card.hidden)count++}status.textContent=`${count} relevant areas shown.`;});})();
