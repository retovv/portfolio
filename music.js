'use strict';
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
const catalog={
 guitar:{name:'Гитара',start:'Первый аккорд',base:'Ритм и гармония',pro:'Свой гитарный стиль',desc:'Освоить базовые аккорды и сыграть первый любимый трек.'},
 voice:{name:'Вокал',start:'Первый звук',base:'Голос и опора',pro:'Выразительный вокал',desc:'Развивать дыхание, интонацию и уверенность на любимом репертуаре.'},
 keys:{name:'Клавиши',start:'Первая мелодия',base:'Гармония и аккомпанемент',pro:'Импровизация и аранжировка',desc:'Разобраться с клавиатурой, мелодией и простой гармонией на практике.'},
 drums:{name:'Барабаны',start:'Первый ритм',base:'Грув и координация',pro:'Мастерская ритма',desc:'Освоить координацию, ровный пульс и первые ритмические рисунки.'}
};
const scheduleData=[
 {id:'m18',day:'Понедельник',time:'18:00',type:'Индивидуально',period:'weekday'},
 {id:'w19',day:'Среда',time:'19:00',type:'Индивидуально',period:'weekday'},
 {id:'s12',day:'Суббота',time:'12:00',type:'Мини-группа',period:'weekend'},
 {id:'s15',day:'Суббота',time:'15:00',type:'Индивидуально',period:'weekend'},
 {id:'su11',day:'Воскресенье',time:'11:00',type:'Мини-группа',period:'weekend'},
 {id:'su16',day:'Воскресенье',time:'16:00',type:'Индивидуально',period:'weekend'}
];
const state={instrument:'guitar',day:'all',slot:null,confirmed:false};
const cards=qa('.instrument'),instrumentSel=q('#instrument-select'),scheduleSel=q('#schedule-instrument'),slotList=q('#slots'),book=q('#book');
function program(){
 const item=catalog[state.instrument],experience=q('#experience').value,goal=q('input[name="goal"]:checked').value;
 const level={beginner:'старт',some:'продолжение',advanced:'продвинутый'}[experience];
 const title=goal==='stage'&&experience!=='beginner'?'Подготовка к выступлению':experience==='beginner'?item.start:experience==='some'?item.base:item.pro;
 const mode=goal==='fun'&&experience!=='beginner'?'индивидуально или мини-группа':'индивидуально';
 const goalText={fun:'Цель — играть музыку, которая нравится.',tech:'Цель — сделать технику увереннее и чище.',stage:'Цель — постепенно подготовить материал для сцены.'}[goal];
 q('#program-title').textContent=title;q('#program-tags').textContent=item.name+' · '+level+' · '+mode;q('#program-description').textContent=item.desc+' '+goalText;
}
function resetBooking(){state.slot=null;state.confirmed=false;book.disabled=true;book.textContent='Подтвердить демо ↗';q('#chosen').textContent='Выбери занятие выше';q('#booking-message').textContent='Здесь появятся параметры выбранного урока.';q('#booking').classList.remove('confirmed');}
function renderSlots(){
 const days=scheduleData.filter(slot=>state.day==='all'||state.day===slot.period);
 slotList.replaceChildren(...days.map(slot=>{
  const button=document.createElement('button');button.type='button';button.className='slot';button.dataset.slot=slot.id;button.setAttribute('aria-pressed',String(state.slot?.id===slot.id));
  const day=document.createElement('span');day.className='slot-day';day.textContent=slot.day;
  const time=document.createElement('span');time.className='slot-time';time.textContent=slot.time;
  const mode=document.createElement('span');mode.className='slot-mode';mode.textContent=catalog[state.instrument].name+' · '+slot.type;
  button.append(day,time,mode);button.addEventListener('click',()=>chooseSlot(slot,button));return button;
 }));
}
function chooseSlot(slot,button){state.slot=slot;state.confirmed=false;qa('.slot').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));book.disabled=false;book.textContent='Подтвердить демо ↗';q('#booking').classList.remove('confirmed');q('#chosen').textContent=catalog[state.instrument].name+' · '+slot.day+', '+slot.time;q('#booking-message').textContent=slot.type+' · пример учебного занятия.';}
function chooseInstrument(value){if(!catalog[value])return;state.instrument=value;instrumentSel.value=value;scheduleSel.value=value;cards.forEach(card=>{const on=card.dataset.instrument===value;card.classList.toggle('selected',on);card.setAttribute('aria-pressed',String(on));});program();resetBooking();renderSlots();}
cards.forEach(card=>card.addEventListener('click',()=>chooseInstrument(card.dataset.instrument)));
instrumentSel.addEventListener('change',()=>chooseInstrument(instrumentSel.value));
scheduleSel.addEventListener('change',()=>chooseInstrument(scheduleSel.value));
q('#experience').addEventListener('change',program);qa('input[name="goal"]').forEach(r=>r.addEventListener('change',program));
const days=qa('.days button');days.forEach(button=>button.addEventListener('click',()=>{state.day=button.dataset.day;days.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));resetBooking();renderSlots();}));
book.addEventListener('click',()=>{if(!state.slot||state.confirmed)return;state.confirmed=true;book.disabled=true;book.textContent='Демо подтверждено ✓';q('#chosen').textContent='Демо-запись готова!';q('#booking-message').textContent=catalog[state.instrument].name+' · '+state.slot.day+', '+state.slot.time+' · '+state.slot.type+'. Заявка не отправлена.';q('#booking').classList.add('confirmed');});
const menu=q('.menu'),nav=q('#nav');function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});qa('#nav a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
program();renderSlots();
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const ob=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');ob.unobserve(entry.target);}}),{threshold:.12});qa('.reveal').forEach(el=>{el.classList.add('wait');ob.observe(el);});}
