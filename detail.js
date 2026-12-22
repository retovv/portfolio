'use strict';
const CARS={sedan:{name:'Седан / купе',factor:1},suv:{name:'Кроссовер',factor:1.15},xl:{name:'Внедорожник / XL',factor:1.3}};
const PACKAGES={essential:{name:'Essential',base:4900,includes:['Деликатная мойка кузова','Уход за колёсными арками','Очистка стёкол']},interior:{name:'Interior',base:8900,includes:['Очистка салона','Уход за пластиком и обивкой','Очистка стёкол изнутри']},signature:{name:'Signature',base:17900,includes:['Подготовка кузова','Обработка лакокрасочного покрытия','Полировка по сценарию']},protection:{name:'Protection',base:32900,includes:['Подготовка кузова','Нанесение защитного состава','Рекомендации по уходу']}};
const EXTRAS={glass:{name:'Гидрофоб для стёкол',base:2500},wheels:{name:'Уход за дисками',base:3000},leather:{name:'Уход за кожей',base:4500}};
function quote(carKey,packKey,extraKeys=[]){
 const car=CARS[carKey],pack=PACKAGES[packKey];
 if(!car||!pack||!extraKeys.every(key=>Object.hasOwn(EXTRAS,key)))throw Error('Unknown option');
 const extras=[...new Set(extraKeys)].map(key=>EXTRAS[key]);
 const base=Math.round(pack.base*car.factor/100)*100;
 const extra=extras.reduce((s,x)=>s+x.base,0);
 return{car,pack,extras,base,extra,total:base+extra};
}
function rub(n){return n.toLocaleString('ru-RU')+' ₽'}
function setup(){
 const nav=document.getElementById('dnav'),menu=document.querySelector('.d-menu');
 menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Открыть меню':'Закрыть меню');nav.classList.toggle('open',!open)});
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню')}));
 const tabs=[...document.querySelectorAll('.gallery-tabs button')],tiles=[...document.querySelectorAll('.gallery-item')];
 tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});tiles.forEach(x=>x.hidden=b.dataset.filter!=='all'&&x.dataset.category!==b.dataset.filter)}));
 const dialog=document.getElementById('photo-dialog'),img=document.getElementById('dialog-img'),title=document.getElementById('dialog-title');let previous=null;
 tiles.forEach(t=>t.addEventListener('click',()=>{previous=t;img.src='./'+t.dataset.image;img.alt=t.querySelector('img').alt;title.textContent=t.dataset.title;if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')}));
 document.getElementById('close-dialog').addEventListener('click',()=>{if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open')});
 dialog.addEventListener('close',()=>previous?.focus());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
 const form=document.getElementById('estimate-form'),result=document.getElementById('order-result'),orderText=document.getElementById('order-text');
 let current;
 function update(){
  const data=new FormData(form);current=quote(data.get('car'),data.get('package'),data.getAll('extra'));
  document.getElementById('summary-package').textContent=current.pack.name;
  document.getElementById('summary-car').textContent=current.car.name;
  document.getElementById('base-price').textContent=rub(current.base);
  document.getElementById('extra-price').textContent=rub(current.extra);
  document.getElementById('total').textContent=rub(current.total);
  const ul=document.getElementById('summary-includes');ul.replaceChildren();
  [...current.pack.includes,...current.extras.map(x=>'+ '+x.name)].forEach(s=>{const li=document.createElement('li');li.textContent=s;ul.append(li)});
  result.hidden=true;
 }
 form.addEventListener('change',update);
 form.addEventListener('reset',()=>setTimeout(update,0));
 document.querySelectorAll('.service-pick').forEach(b=>b.addEventListener('click',()=>{const input=[...form.elements.package].find(x=>x.value===b.dataset.package);if(input){input.checked=true;update();document.getElementById('estimate').scrollIntoView();input.focus({preventScroll:true})}}));
 document.getElementById('create-order').addEventListener('click',()=>{const q=current;orderText.value=['Демонстрационный расчёт ARC','Класс: '+q.car.name,'Сценарий: '+q.pack.name,...q.pack.includes.map(s=>'• '+s),...q.extras.map(x=>'+ '+x.name), 'Итого: '+rub(q.total),'Условная стоимость. Не является заказом.'].join('\n');result.hidden=false;document.getElementById('copy-note').textContent='';result.scrollIntoView({block:'nearest'});result.focus({preventScroll:true})});
 document.getElementById('copy-order').addEventListener('click',async()=>{const status=document.getElementById('copy-note');try{await navigator.clipboard.writeText(orderText.value);status.textContent='Расчёт скопирован.'}catch{orderText.focus();orderText.select();status.textContent='Текст выделен — скопируйте обычным способом.'}});
 update();
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('reveal-ready');const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');observer.unobserve(x.target)}}),{threshold:.12});
  document.querySelectorAll('[data-reveal]').forEach(x=>observer.observe(x));
 }
}
if(typeof document!=='undefined')setup();
if(typeof module!=='undefined')module.exports={quote,rub,CARS,PACKAGES,EXTRAS};
