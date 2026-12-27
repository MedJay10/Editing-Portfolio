document.documentElement.classList.add('js');
const loader=document.querySelector('.loader');
const hideLoader=()=>loader.classList.add('hide');
setTimeout(hideLoader,650);
window.addEventListener('load',()=>setTimeout(hideLoader,300),{once:true});
const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('#site-nav');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');}
toggle.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(isOpen));toggle.setAttribute('aria-label',isOpen?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const items=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});items.forEach(item=>observer.observe(item));}else items.forEach(item=>item.classList.add('visible'));
const sectionLinks=[...nav.querySelectorAll('a')];
const sections=[...document.querySelectorAll('main>section[id]')];
function updateNav(){let active='home';for(const section of sections){if(section.getBoundingClientRect().top<150)active=section.id;}sectionLinks.forEach(a=>a.classList.toggle('current',a.getAttribute('href')==='#'+active));}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();
const player=document.querySelector('#player-dialog'), shell=document.querySelector('#player-shell'), title=document.querySelector('#player-title'), external=document.querySelector('#player-external');
let lastOpener=null;
function openVideo(id,opener){const project=document.querySelector('[data-video="'+id+'"]');if(!project)return;lastOpener=opener;title.textContent=project.dataset.title;external.href=project.dataset.link;const iframe=document.createElement('iframe');iframe.title='TikTok video: '+project.dataset.title;iframe.src='https://www.tiktok.com/player/v1/'+id+'?autoplay=0&loop=0&music_info=0&description=0';iframe.allow='fullscreen; encrypted-media; picture-in-picture';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';shell.replaceChildren(iframe);player.showModal();document.body.style.overflow='hidden';}
document.querySelectorAll('.play-button').forEach(btn=>btn.addEventListener('click',()=>openVideo(btn.closest('[data-video]').dataset.video,btn)));document.querySelectorAll('[data-play]').forEach(btn=>btn.addEventListener('click',()=>openVideo(btn.dataset.play,btn)));
document.querySelector('#close-player').addEventListener('click',()=>player.close());
player.addEventListener('click',event=>{if(event.target===player)player.close()});
player.addEventListener('close',()=>{shell.replaceChildren();document.body.style.overflow='';lastOpener?.focus()});
const copy=document.querySelector('#copy-discord'),copyText=document.querySelector('#copy-text'),copyStatus=document.querySelector('#copy-status');let copyTimer;
copy.addEventListener('click',async()=>{let ok=false;try{await navigator.clipboard.writeText('art7.exe');ok=true;}catch{const input=document.createElement('textarea');input.value='art7.exe';input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();try{ok=document.execCommand('copy')}catch{}input.remove();}clearTimeout(copyTimer);copyText.textContent=ok?'Copied!':'Copy username';copyStatus.textContent=ok?'Discord username copied.':'Copy this username manually: art7.exe';copyTimer=setTimeout(()=>{copyText.textContent='Copy username';copyStatus.textContent='';},3500);});


// Pause ambient motion on request and respect the visitor's system motion setting.
const heroVideo=document.querySelector('#hero-video'),backgroundToggle=document.querySelector('#background-toggle'),backgroundToggleLabel=document.querySelector('#background-toggle-label');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function syncBackground(){const paused=heroVideo.paused;backgroundToggle.classList.toggle('is-paused',paused);backgroundToggleLabel.textContent=paused?'Play background':'Pause background';backgroundToggle.setAttribute('aria-label',paused?'Play background video':'Pause background video');}
function applyMotionPreference(){if(reducedMotion.matches){heroVideo.pause();backgroundToggle.hidden=true;}else{backgroundToggle.hidden=false;heroVideo.play().catch(()=>syncBackground());syncBackground();}}
backgroundToggle.addEventListener('click',()=>{if(heroVideo.paused)heroVideo.play().catch(()=>syncBackground());else heroVideo.pause();syncBackground();});
heroVideo.addEventListener('play',syncBackground);heroVideo.addEventListener('pause',syncBackground);heroVideo.addEventListener('error',()=>{backgroundToggle.hidden=true;});
if(reducedMotion.addEventListener)reducedMotion.addEventListener('change',applyMotionPreference);
applyMotionPreference();
