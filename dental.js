'use strict';
const qs=(selector)=>document.querySelector(selector);
const qa=(selector)=>[...document.querySelectorAll(selector)];
const descriptions={
  'Консультация':'Первичный визит начинается с обсуждения ваших вопросов и осмотра. Дальнейший план определяет специалист.',
  'Гигиена':'На консультации можно обсудить необходимость профессиональной гигиены и индивидуальный план ухода.',
  'Терапия':'Приём посвящён обсуждению состояния зубов и возможных вариантов диагностики и лечения.',
  'Ортопедия':'На консультации специалист может оценить состояние зубного ряда и обсудить возможные варианты восстановления.'
};
const links={'Консультация':'Выбрать консультацию','Гигиена':'Выбрать гигиену','Терапия':'Выбрать терапию','Ортопедия':'Выбрать ортопедию'};
const select=qs('#book-service'),summary=qs('#booking-summary'),result=qs('#booking-result');
const days=[{d:'Пн',n:'1-й день',times:['09:30','11:00','13:30','16:00']},{d:'Вт',n:'2-й день',times:['10:00','12:00','14:30','18:00']},{d:'Ср',n:'3-й день',times:['09:00','11:30','15:00','17:30']},{d:'Чт',n:'4-й день',times:['10:30','12:30','15:30','18:30']}];
let currentDay=0,currentTime=null;
function setSummary(){summary.textContent=currentTime?select.value+' · '+days[currentDay].n+' · '+currentTime+' (условно)':select.value+' · '+days[currentDay].n+' · Выберите время.';result.hidden=true;}
function setService(s){if(!Object.hasOwn(descriptions,s))return;select.value=s;qa('.service').forEach(el=>{let chosen=el.dataset.service===s;el.classList.toggle('active',chosen);el.setAttribute('aria-pressed',String(chosen));});qs('#service-description').textContent=descriptions[s];qs('#service-book').textContent=links[s]+' ↗';setSummary();}
function makeOpt(parent,{label,sub,selected,onClick}){const b=document.createElement('button');b.type='button';b.className='opt';b.setAttribute('aria-pressed',String(selected));if(sub){const strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=label;small.textContent=sub;b.append(strong,small);}else{b.textContent=label;}b.addEventListener('click',onClick);parent.append(b);}
function renderTimes(){const target=qs('#time-options');target.replaceChildren();days[currentDay].times.forEach(t=>makeOpt(target,{label:t,selected:t===currentTime,onClick:()=>{currentTime=t;renderTimes();setSummary();}}));}
function renderDays(){const target=qs('#day-options');target.replaceChildren();days.forEach((v,i)=>makeOpt(target,{label:v.d,sub:v.n,selected:currentDay===i,onClick:()=>{currentDay=i;currentTime=null;renderDays();renderTimes();setSummary();}}));}
qa('.service').forEach(el=>el.addEventListener('click',()=>setService(el.dataset.service)));
select.addEventListener('change',()=>setService(select.value));
qs('#book-form').addEventListener('submit',e=>{e.preventDefault();result.hidden=false;result.textContent=currentTime?'Демо-запись: '+select.value+', '+days[currentDay].n+', '+currentTime+'. Никакие данные не переданы и реальная запись не создана.':'Выберите время, чтобы продолжить демонстрацию.';});
renderDays();renderTimes();setService('Консультация');
const menu=qs('.menu'),nav=qs('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');});qa('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');}));
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const ob=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');ob.unobserve(e.target);}});},{threshold:.08});qa('.reveal').forEach(el=>ob.observe(el));}
