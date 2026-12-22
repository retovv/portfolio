'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rub=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const halls=[
{name:'Главный зал',label:'Большие окна · естественный свет',text:'Простор для больших творческих замыслов и мягкого дневного света. На официальном сайте указаны 140 м² и пять больших окон.',image:'main',alt:'Пример светлого просторного зала',price:2500,link:'glavnyy-zal'},
{name:'Библиотека',label:'80 м² · две интерьерные зоны',text:'Уютная атмосфера для выразительных портретов, семейных историй и съёмок с классическим интерьером. Официальное описание указывает две разные зоны.',image:'library',alt:'Пример уютного интерьерного пространства',price:2200,link:'biblioteka'},
{name:'Мастерская',label:'Циклорама · студийный свет',text:'Пространство для контент-съёмок и экспериментов с освещением. Условия использования оборудования уточняйте в официальном описании зала.',image:'workshop',alt:'Пример студийного оборудования',price:2000,link:'mastrerskaya'},
{name:'Детский зал',label:'40 м² · семейные истории',text:'Пространство для самых тёплых кадров, игр и семейных моментов. Посмотрите актуальный интерьер и условия на странице студии.',image:'kids',alt:'Пример детского интерьера',price:2000,link:'detskiy-zal'},
{name:'Малый зал',label:'40 м² · камерная атмосфера',text:'Уютное пространство для портретов и спокойных небольших съёмок. Актуальный интерьер представлен на официальной странице зала.',image:'small',alt:'Пример небольшого светлого пространства',price:2000,link:'malyy-zal'}
];
const formats={
portrait:{title:'Индивидуальная съёмка',image:'yaroslavl',alt:'Портрет женщины в Ярославле',text:'Свет, композиция и настроение, которые помогают показать характер. Выбирайте подходящий зал и фотографа.'},
family:{title:'Семейная съёмка',image:'familyru',alt:'Семейная фотография в Новосибирске',text:'Движение, объятия, нежность. Пространство, где можно быть рядом и сохранить настоящие семейные моменты.'},
couple:{title:'Love story',image:'couple',alt:'Фотография пары в Москве',text:'От тихих касаний до ярких эмоций. Подберите зал, который подчеркнёт вашу историю вдвоём.'},
content:{title:'Контент и fashion',image:'moscow',alt:'Художественный портрет в Москве',text:'Создайте серию кадров для личного бренда, коллекции или творческого проекта. Подберите свет, фон и атмосферу.'},
event:{title:'Мероприятие'}
};
const gallery=[
{image:'familyru',title:'Семейная история',alt:'Семейная фотография, Новосибирск'},
{image:'moscow',title:'Портрет',alt:'Художественный портрет, Москва'},
{image:'couple',title:'Love story',alt:'Съёмка пары, Москва'},
{image:'yaroslavl',title:'Fashion',alt:'Портрет, Ярославль'},
{image:'maleru',title:'Творческий кадр',alt:'Мужской портрет в отражении, Москва'}
];
let hall=0,shoot='portrait',photo=0,duration=1,lastDialogTrigger=null;
const path=name=>'istoria-'+name+'.jpg';
function swap(img,name,alt){const src=path(name);if(img.getAttribute('src')===src){img.alt=alt;return;}img.classList.add('changing');img.src=src;img.alt=alt;setTimeout(()=>img.classList.remove('changing'),220);}
function renderHall(index){hall=(index+halls.length)%halls.length;const item=halls[hall];swap($('#hall-image'),item.image,item.alt);$('#hall-number').textContent=String(hall+1).padStart(2,'0')+' / 05';$('#hall-kicker').textContent=item.label;$('#hall-name').textContent=item.name;$('#hall-text').textContent=item.text;$('#hall-price').textContent=rub(item.price)+' / час';$('#hall-source').href='https://istoriavrn.ru/'+item.link;$$('[data-hall]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.hall===hall)));}
$$('[data-hall]').forEach(x=>x.addEventListener('click',()=>renderHall(+x.dataset.hall)));$('#hall-prev').addEventListener('click',()=>renderHall(hall-1));$('#hall-next').addEventListener('click',()=>renderHall(hall+1));
function goBooking(){updateBooking();$('#booking').scrollIntoView({behavior:reduced?'instant':'smooth'});}
$('#hall-book').addEventListener('click',()=>{$('#book-room').value=String(hall);goBooking();});
$$('[data-shoot]').forEach(x=>x.addEventListener('click',()=>{shoot=x.dataset.shoot;const f=formats[shoot];$$('[data-shoot]').forEach(b=>{b.classList.toggle('active',b===x);b.setAttribute('aria-pressed',String(b===x));});swap($('#shoot-image'),f.image,f.alt);$('#shoot-title').textContent=f.title;$('#shoot-text').textContent=f.text;}));$('#shoot-book').addEventListener('click',()=>{$('#book-type').value=shoot;goBooking();});
document.querySelector('.event-content .btn').addEventListener('click',()=>{$('#book-type').value='event';updateBooking();});
function openDialog(dialog,trigger){lastDialogTrigger=trigger||document.activeElement;dialog.showModal();document.body.style.overflow='hidden';}
function renderPhoto(index){photo=(index+gallery.length)%gallery.length;const p=gallery[photo];$('#gallery-image').src=path(p.image);$('#gallery-image').alt=p.alt;$('#gallery-title').textContent=p.title;$('#gallery-count').textContent=(photo+1)+' / '+gallery.length;}
$$('[data-gallery]').forEach(x=>x.addEventListener('click',()=>{renderPhoto(+x.dataset.gallery);openDialog($('#gallery-dialog'),x);}));$('#showcase-play').addEventListener('click',e=>{renderPhoto(0);openDialog($('#gallery-dialog'),e.currentTarget);});
$('#gallery-prev').addEventListener('click',()=>renderPhoto(photo-1));$('#gallery-next').addEventListener('click',()=>renderPhoto(photo+1));
$('#gallery-dialog').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();renderPhoto(photo+1)}if(e.key==='ArrowLeft'){e.preventDefault();renderPhoto(photo-1)}});
$$('dialog').forEach(d=>{d.querySelector('.dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const bounds=d.getBoundingClientRect();if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)d.close();}});d.addEventListener('close',()=>{document.body.style.overflow='';if(lastDialogTrigger)lastDialogTrigger.focus({preventScroll:true});});});
const room=$('#book-room'),type=$('#book-type'),date=$('#book-date'),time=$('#book-time');
function localDate(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const today=new Date(),tomorrow=new Date(today);tomorrow.setDate(today.getDate()+1);date.min=localDate(today);date.value=localDate(tomorrow);
function updateBooking(){const item=halls[+room.value];swap($('#book-photo'),item.image,item.alt);$('#book-room-caption').textContent=item.name;$('#book-type-caption').textContent=formats[type.value].title;$('#book-total').textContent=rub(item.price*duration);}
[room,type,date,time].forEach(x=>x.addEventListener('change',updateBooking));$$('[data-duration]').forEach(x=>x.addEventListener('click',()=>{duration=+x.dataset.duration;$$('[data-duration]').forEach(b=>b.setAttribute('aria-pressed',String(b===x)));updateBooking();}));
$('#book-form').addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const item=halls[+room.value];const day=new Date(date.value+'T12:00:00').toLocaleDateString('ru-RU');$('#booking-text').textContent='Зал: '+item.name+'\nФормат: '+formats[type.value].title+'\nДата: '+day+', '+time.value+'\nПродолжительность: '+duration+' ч.\nАренда: '+rub(item.price*duration)+'\n\nДемо — не подтверждённая бронь.';$('#copy-status').textContent='';openDialog($('#booking-dialog'),document.activeElement);});
$('#booking-copy').addEventListener('click',async()=>{const str=$('#booking-text').textContent;try{await navigator.clipboard.writeText(str);$('#copy-status').textContent='Параметры скопированы.'}catch{const sel=getSelection(),range=document.createRange();range.selectNodeContents($('#booking-text'));sel.removeAllRanges();sel.addRange(range);$('#copy-status').textContent='Текст выделен. Скопируйте его вручную.'}});
const menu=$('.menu'),nav=$('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Закрыть':'Меню'});$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Меню'}));
if('IntersectionObserver' in window&&!reduced){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('shown');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -15px 0px'});$$('.reveal').forEach(el=>observer.observe(el));const counter=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,end=+el.dataset.count,start=performance.now(),suffix=el.dataset.suffix||'';function tick(now){const t=Math.min(1,(now-start)/800);el.textContent=Math.round(end*(1-Math.pow(1-t,3)))+suffix;if(t<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);counter.unobserve(el);}),{threshold:.5});$$('[data-count]').forEach(el=>counter.observe(el));}
let ticking=false;function scrollEffect(){const max=document.documentElement.scrollHeight-innerHeight;$('.progressbar').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';const event=$('[data-parallax]');if(!reduced){const rect=event.parentElement.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight){const move=Math.max(-65,Math.min(65,(innerHeight/2-rect.top-rect.height/2)*.12));event.style.transform='translate3d(0,'+move+'px,0)';}}ticking=false;}window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scrollEffect)}},{passive:true});window.addEventListener('resize',scrollEffect);scrollEffect();updateBooking();
