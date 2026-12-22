'use strict';
const q=(selector,root=document)=>root.querySelector(selector);
const qa=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const cases={
 light:{title:'Тихий свет',category:'01 / Квартира · минимализм',img:'interior-35776702.jpg',alt:'Светлая гостиная с растениями и спокойной палитрой',description:'Спокойное пространство с мягкими фактурами, естественным светом и небольшим количеством предметов. Главная идея — дать воздуху и простым формам больше места.',materials:['Лён','Светлое дерево','Мягкая палитра']},
 wood:{title:'Дом с теплом',category:'02 / Дом · натуральные материалы',img:'interior-36777971.jpg',alt:'Кухня с деревянными фасадами и островом',description:'Общая зона, вокруг которой строится жизнь дома. Удобное хранение, натуральная древесина и большой рабочий остров поддерживают разные повседневные сценарии.',materials:['Дерево','Камень','Светлые поверхности']},
 coffee:{title:'Место встречи',category:'03 / Кафе · коммерческое пространство',img:'interior-31525590.jpg',alt:'Кафе с большими окнами и деревянными стульями',description:'Лаконичное кафе, где свет и посадочные места задают ритм. Возможность прийти на короткую встречу, поработать или спокойно выпить кофе.',materials:['Дерево','Стекло','Матовые фактуры']},
 stone:{title:'Фактура',category:'04 / Квартира · тактильный интерьер',img:'interior-9056700.jpg',alt:'Каменная чаша и древесная фактура в ванной',description:'Детали становятся центром композиции: природная текстура камня, тёплое дерево и лаконичные формы. Концепция небольшого пространства с выразительным характером.',materials:['Камень','Дерево','Неяркий свет']}
};
const filters=qa('.filters button'),cards=qa('.case-card');
filters.forEach(btn=>btn.addEventListener('click',()=>{
  const selected=btn.dataset.filter;
  filters.forEach(x=>{x.classList.toggle('active',x===btn);x.setAttribute('aria-pressed',String(x===btn));});
  let count=0;
  cards.forEach(card=>{card.hidden=selected!=='all'&&card.dataset.category!==selected;if(!card.hidden)count++;});
  q('#case-count').textContent=String(count).padStart(2,'0')+' '+(count===1?'концепция':'концепции');
}));
const dialog=q('#case-dialog');let lastTrigger=null;
qa('.case-launch').forEach(button=>button.addEventListener('click',()=>{
  const item=cases[button.dataset.case];if(!item)return;
  lastTrigger=button; q('#dialog-image').src=item.img;q('#dialog-image').alt=item.alt;q('#dialog-category').textContent=item.category;q('#dialog-title').textContent=item.title;q('#dialog-description').textContent=item.description;
  const materials=q('#dialog-materials');materials.replaceChildren(...item.materials.map(name=>{const el=document.createElement('span');el.textContent=name;return el;}));
  dialog.showModal();q('#close-dialog').focus();
}));
q('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{lastTrigger?.focus({preventScroll:true});});
q('#dialog-cta').addEventListener('click',()=>dialog.close());
const area=q('#area'),slider=q('#area-slider'),rates={plan:1200,concept:2600,complete:4200},format=new Intl.NumberFormat('ru-RU');
const clamp=value=>Math.max(20,Math.min(300,Math.round(Number(value)||20)));
function update(value){
  const n=clamp(value),pack=q('input[name="package"]:checked').value,rate=rates[pack];
  slider.value=n; q('#total').textContent=format.format(n*rate)+' ₽';q('#result-meta').textContent=format.format(n)+' м² × '+format.format(rate)+' ₽';
}
slider.addEventListener('input',()=>{area.value=slider.value;update(slider.value);});
area.addEventListener('input',()=>{if(area.value!==''&&Number(area.value)>=20&&Number(area.value)<=300)update(area.value);});
area.addEventListener('change',()=>{area.value=clamp(area.value);update(area.value);});
qa('input[name="package"]').forEach(r=>r.addEventListener('change',()=>update(area.value)));
update(area.value);
const menu=q('.menu-toggle'),nav=q('#main-nav');
const closeMenu=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');};
menu.addEventListener('click',()=>{const opened=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!opened));nav.classList.toggle('open',!opened);});
qa('#main-nav a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
q('#calc-contact').addEventListener('click',()=>{const description=q('#description');if(!description.value.trim()){const pack=q('input[name="package"]:checked').closest('.pkg').querySelector('b').textContent;description.value='Площадь: '+clamp(area.value)+' м². Пакет: '+pack+'. Ориентир: '+q('#total').textContent+'.';}});
q('#contact-form').addEventListener('submit',e=>{e.preventDefault();const msg=q('#form-message');msg.textContent='Демо-заявка подготовлена: '+q('#project-type').value+'. Описание: '+q('#description').value.trim()+'. Данные не отправлены.';msg.hidden=false;});
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ob=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');ob.unobserve(entry.target);}}),{threshold:.12});
 qa('.reveal').forEach(el=>{el.classList.add('is-waiting');ob.observe(el);});
}
