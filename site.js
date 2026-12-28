'use strict';
const navLinks=[...document.querySelectorAll('.gnb nav a')];
const pages=[...document.querySelectorAll('main>.page')];
let activePage='work';
let worksScroll=0;
function setActiveNav(hash){navLinks.forEach(link=>{if(link.hash===hash)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}
function showDetail(id){
 const target=id?document.getElementById(id):null;
 document.querySelectorAll('.detail').forEach(detail=>{
  const open=detail===target;
  if(!open)closePrototypeMenu(detail);
  if(open&&!detail.classList.contains('open'))detail.scrollTop=0;
  detail.classList.toggle('open',open);detail.setAttribute('aria-hidden',String(!open));
  const frame=detail.querySelector('.live-case-study');
  if(frame){if(open&&!frame.getAttribute('src')){frame.src=frame.dataset.src;const node=new URL(frame.dataset.src,location.href).searchParams.get('node-id');detail.querySelectorAll('[data-prototype-node]').forEach(button=>{if(button.dataset.prototypeNode===node)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});}else if(!open&&frame.getAttribute('src'))frame.removeAttribute('src');}
 });
 document.body.classList.toggle('detail-open',!!target);
}
function resizeContactRule(){const image=document.querySelector('.contact-rule img');image.style.transform='scaleX('+(image.parentElement.clientWidth/1720)+')';}
function route(hash=location.hash,push=false){
 let id=(hash||'#work').slice(1);
 if(id==='orbit')id='work';
 const detail=id.startsWith('project-')?document.getElementById(id):null;
 if(detail){if(!document.body.classList.contains('detail-open'))worksScroll=window.scrollY;activePage='work';showDetail(id);setActiveNav('#work');}
 else{
  if(!['work','about','contact'].includes(id))id='work';
  const wasDetail=document.body.classList.contains('detail-open');showDetail(null);activePage=id;setActiveNav('#'+id);
  const top=wasDetail&&id==='work'?worksScroll:document.getElementById(id).offsetTop;
  window.scrollTo({top,behavior:push&&!wasDetail&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});resizeContactRule();
 }
 if(push)history.pushState(null,'','#'+id);
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');if(!link)return;
 event.preventDefault();if(link.hasAttribute('data-scroll-top')){window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
 route(link.hash,true);
});
addEventListener('popstate',()=>route());
addEventListener('hashchange',()=>route());
addEventListener('keydown',event=>{if(event.key==='Escape'&&document.body.classList.contains('detail-open'))route('#work',true);});
addEventListener('resize',resizeContactRule);
let scrollTick=false;
function updateScrollNav(){scrollTick=false;if(document.body.classList.contains('detail-open'))return;const position=scrollY+innerHeight*.35;let current='work';for(const page of pages){if(page.offsetTop<=position)current=page.id;}activePage=current;setActiveNav('#'+current);}
addEventListener('scroll',()=>{if(!scrollTick){scrollTick=true;requestAnimationFrame(updateScrollNav);}},{passive:true});
const filters=[...document.querySelectorAll('[data-filter]')];
function filterWorks(button){const category=button.dataset.filter;filters.forEach(filter=>{const selected=filter===button;filter.setAttribute('aria-selected',String(selected));filter.tabIndex=selected?0:-1;});document.querySelectorAll('.work-card').forEach(card=>card.hidden=category!=='all'&&card.dataset.category!==category);document.getElementById('works-grid').setAttribute('aria-labelledby',button.id);}
filters.forEach((button,index)=>{button.addEventListener('click',()=>filterWorks(button));button.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowRight')next=(index+1)%filters.length;else if(event.key==='ArrowLeft')next=(index+filters.length-1)%filters.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=filters.length-1;else return;event.preventDefault();filters[next].focus();filterWorks(filters[next]);});});
pages.forEach(page=>page.hidden=false);
route();

(()=>{
 const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
 const rows=[...document.querySelectorAll('#about .profile-row')];
 let rowAnimations=[];
 const aboutObserver=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  if(!motionPreference.matches)rowAnimations=rows.map((row,index)=>row.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:560,delay:index*150,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}));
  aboutObserver.disconnect();
 },{threshold:.15,rootMargin:'0px 0px -8% 0px'});
 const table=document.querySelector('#about .profile-table');if(table)aboutObserver.observe(table);
 const email=document.querySelector('.contact-email');if(!email)return;
 const address=email.textContent.trim();let typingTimer,typed=0,started=false;
 email.setAttribute('aria-label',address);email.classList.add('email-typewriter');
 const measure=document.createElement('span');measure.className='email-measure';measure.textContent=address;measure.setAttribute('aria-hidden','true');
 const text=document.createElement('span');text.className='email-typed';text.textContent=address;text.setAttribute('aria-hidden','true');email.replaceChildren(measure,text);
 const finish=()=>{clearTimeout(typingTimer);typed=address.length;text.textContent=address;email.classList.remove('is-typing');};
 const tick=()=>{text.textContent=address.slice(0,++typed);if(typed<address.length)typingTimer=setTimeout(tick,46);else typingTimer=setTimeout(finish,350);};
 const emailObserver=new IntersectionObserver(entries=>{if(started||!entries.some(entry=>entry.isIntersecting))return;started=true;emailObserver.disconnect();if(motionPreference.matches)return;typed=0;text.textContent='';email.classList.add('is-typing');typingTimer=setTimeout(tick,140);},{threshold:.8});
 emailObserver.observe(email);email.addEventListener('focus',finish);
 motionPreference.addEventListener('change',()=>{if(motionPreference.matches){rowAnimations.forEach(animation=>animation.cancel());finish();}});
})();

(()=>{
 document.querySelectorAll('#about .profile-row').forEach((row,index)=>{
  const entries=row.querySelector('.profile-entries'),items=[...entries.children];if(items.length<2)return;
  const label=row.querySelector('.profile-label'),title=label.firstChild.textContent.trim();
  const more=document.createElement('div');more.className='profile-more';more.id='profile-more-'+index;
  const inner=document.createElement('div');inner.className='profile-more-inner';const list=document.createElement('div');list.className='profile-more-list';
  items.slice(1).forEach(item=>list.append(item));inner.append(list);more.append(inner);entries.append(more);row.classList.add('is-collapsible');
  const button=document.createElement('button');button.className='profile-toggle';button.type='button';button.setAttribute('aria-controls',more.id);button.append(document.createTextNode(title));const icon=document.createElement('span');icon.setAttribute('aria-hidden','true');button.append(icon);label.replaceChildren(button);
  let expanded=false,pointerFocus=false;
  const setExpanded=open=>{expanded=open;row.classList.toggle('is-expanded',open);button.setAttribute('aria-expanded',String(open));more.setAttribute('aria-hidden',String(!open));more.inert=!open;icon.textContent=open?'−':'+';};
  setExpanded(false);
  row.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')setExpanded(true);});
  row.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'&&!row.contains(document.activeElement))setExpanded(false);});
  button.addEventListener('pointerdown',()=>pointerFocus=true);
  button.addEventListener('click',()=>{setExpanded(!expanded);pointerFocus=false;});
  row.addEventListener('focusin',()=>{if(!pointerFocus)setExpanded(true);});
  row.addEventListener('focusout',event=>{if(!row.contains(event.relatedTarget)&&!row.matches(':hover'))setExpanded(false);pointerFocus=false;});
  row.addEventListener('keydown',event=>{if(event.key==='Escape'){setExpanded(false);button.focus();}});
 });
})();
