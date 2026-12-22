'use strict';
const projects=[
{title:'Кухни',type:'kitchen',image:'31234946',desc:'Комфортная зона для ежедневной жизни. Планировка, фасады и наполнение подбираются с учётом размеров помещения.',features:['Прямая или угловая конфигурация','Место для техники и систем хранения','Разные варианты цвета фасадов']},
{title:'Шкафы',type:'wardrobe',image:'6580395',desc:'Хранение, которое экономит пространство и выглядит аккуратно. Конфигурацию полок, штанг и ящиков можно согласовать отдельно.',features:['Встроенный или отдельно стоящий шкаф','Открытые и закрытые секции','Удобная внутренняя организация']},
{title:'Гостиные и ТВ-зоны',type:'living',image:'14614673',desc:'Цельная композиция для гостиной: место для телевизора, техники и вещей без лишнего визуального шума.',features:['Тумба и настенные секции','Место для кабелей и техники','Фасады в сочетании с интерьером']},
{title:'Гардеробные',type:'wardrobe',image:'7005285',desc:'Продуманная система хранения для одежды, обуви и аксессуаров под размеры вашей гардеробной.',features:['Штанги, полки и выдвижные ящики','Доступ к часто используемым вещам','Оптимизация свободного пространства']},
{title:'Кухни с островом',type:'kitchen',image:'36777971',desc:'Место для готовки, общения и хранения. Конфигурацию острова можно адаптировать к размерам и планировке помещения.',features:['Рабочая поверхность и хранение','Зона для завтрака или общения','Согласование материалов и размеров']}
];
const typeInfo={kitchen:{title:'Кухня',image:'31234946'},wardrobe:{title:'Шкаф',image:'6580395'},living:{title:'ТВ-зона',image:'14614673'}};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let selectedType='kitchen',selectedFinish='Светлое дерево',currentProject=0;
function selectFilter(filter){$$('[data-filter]').forEach(b=>{const selected=b.dataset.filter===filter;b.setAttribute('aria-pressed',selected);b.classList.toggle('active',selected)});$$('.card').forEach(c=>c.hidden=filter!=='all'&&c.dataset.category!==filter)}
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>selectFilter(b.dataset.filter)));
$$('[data-footer-filter]').forEach(b=>b.addEventListener('click',()=>selectFilter(b.dataset.footerFilter)));
function updateSummary(){const t=typeInfo[selectedType],width=Number($('#width-range').value);$('#summary-title').textContent=t.title;$('#summary-image').src='mebel-'+t.image+'.jpg';$('#summary-image').alt='Иллюстрация: '+t.title;$('#width-output').textContent=width+' см';$('#summary-width').textContent=(width/100).toLocaleString('ru-RU',{minimumFractionDigits:1,maximumFractionDigits:1})+' м';$('#summary-finish').textContent=selectedFinish;$('#summary-message').hidden=true}
function chooseType(type){selectedType=type;$$('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===type));updateSummary()}
$$('[data-type]').forEach(b=>b.addEventListener('click',()=>chooseType(b.dataset.type)));
$$('[data-finish]').forEach(b=>b.addEventListener('click',()=>{selectedFinish=b.dataset.finish;$$('[data-finish]').forEach(x=>x.setAttribute('aria-pressed',x===b));updateSummary()}));
$('#width-range').addEventListener('input',updateSummary);
const projectDialog=$('#project-dialog'),requestDialog=$('#request-dialog');
function showProject(index){currentProject=index;const p=projects[index];$('#dialog-image').src='mebel-'+p.image+'.jpg';$('#dialog-image').alt=p.title;$('#dialog-title').textContent=p.title;$('#dialog-desc').textContent=p.desc;$('#dialog-features').replaceChildren(...p.features.map(x=>{const li=document.createElement('li');li.textContent=x;return li}));projectDialog.showModal()}
$$('[data-project]').forEach(b=>b.addEventListener('click',()=>showProject(Number(b.dataset.project))));
$('#dialog-estimate').addEventListener('click',()=>{chooseType(projects[currentProject].type);projectDialog.close();$('#estimate').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setTimeout(()=>$('#type-buttons button[aria-pressed=true]').focus({preventScroll:true}),250)});
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.close).close()));
[projectDialog,requestDialog].forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
$('#project-form').addEventListener('submit',e=>{e.preventDefault();const note=$('#notes').value.trim();const text=['Демонстрационная заявка','Тип: '+typeInfo[selectedType].title,'Ширина: '+$('#width-range').value+' см','Фасады: '+selectedFinish,note?'Комментарий: '+note:'','Стоимость: уточнить после замера'].filter(Boolean).join('\n');$('#request-text').textContent=text;$('#copy-status').textContent='';$('#summary-message').textContent='Параметры собраны. Заявка не отправлена.';$('#summary-message').hidden=false;requestDialog.showModal()});
$('#copy-request').addEventListener('click',async()=>{const text=$('#request-text').textContent;try{await navigator.clipboard.writeText(text);$('#copy-status').textContent='Параметры скопированы.'}catch{const selection=window.getSelection(),range=document.createRange();range.selectNodeContents($('#request-text'));selection.removeAllRanges();selection.addRange(range);$('#copy-status').textContent='Текст выделен — скопируйте вручную.'}});
const nav=$('#nav'),toggle=$('.navtoggle');toggle.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',isOpen)});$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
updateSummary();
