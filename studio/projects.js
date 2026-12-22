const projects=[
 {id:'frezer',name:'Фрезер',type:'Сайт площадки для мероприятий',color:'#291311',intro:'Как показать зал, пока в нём ещё нет гостей?',body:'Организатору важно представить атмосферу вечера и понять, поместятся ли сцена, столы и зона встречи. Для площадки в бывшем Доме культуры мы соединили эти две задачи в одном маршруте.',title:'От музыки к планировке',detail:'На главной - виниловая пластинка с фирменной этикеткой «Фрезера». Ниже можно переключаться между зонами, сравнивать площадь и смотреть фотографии каждого помещения.',extra:'gallery',note:'В галерее собрали события, чтобы показать, как меняется зал со светом, сценой и гостями.'},
 {id:'gudova',name:'Gudova Group',type:'Корпоративный сайт · строительство',color:'#172d3a',intro:'Как выбрать подрядчика для сложного объекта?',body:'Строительный контроль, финансовое планирование и аудит нужны на разных этапах стройки. На сайте заказчик может начать со своей задачи или с похожего объекта.',title:'Опыт на конкретных объектах',detail:'В портфолио собраны государственные и коммерческие проекты. Фотографии и названия помогают быстро найти знакомый тип объекта и посмотреть, чем занималась команда.',extra:'services',note:'Услуги вынесли в раскрывающийся список. Заказчик видит все направления и открывает подробности только по нужному.'},
 {id:'isu',name:'ISU',type:'Интернет-магазин спортивного питания',color:'#162337',url:'https://isusport.ru/',intro:'От истории бренда к выбору продукта',body:'На первом экране горный пейзаж задаёт характер ISU. У покупателя два пути - познакомиться с историей бренда или сразу перейти к выбору спортивного питания.',title:'Что внутри одной упаковки',detail:'В каталоге рядом стоят разные вкусы протеина и креатин. Число порций, вес, состав порции и цена видны до добавления в корзину. Количество можно менять здесь же.'},
 {id:'padel',name:'POUND4PADEL',type:'Сайт падел-клуба · Махачкала',color:'#0d234d',url:'https://pound-4-padel.ru/',intro:'У каждого игрока свой старт',body:'Кому-то нужен свободный корт на вечер, а кто-то впервые слышит о паделе. Для постоянных игроков вынесли бронирование в шапку. Новичкам предложили выбрать, как они хотят сыграть.',title:'Кто стоит за клубом',detail:'В разделе о команде можно открыть историю каждого из основателей клуба. Крупные портреты задают ритм, а подробности появляются по выбору посетителя.',extra:'../mobile',note:'На телефоне сразу под обложкой можно выбрать первую игру, занятие с тренером или матч с друзьями.'}
]
const grid=document.querySelector('.projects')
grid.innerHTML=projects.map(p=>`<a href="#case-${p.id}" class="piece" data-id="${p.id}"><div class="scene">${poster(p.id)}<div class="peek"><img src="cases/${p.id}.jpg" alt="" loading="lazy"><span>Открыть кейс</span></div></div><div class="legend"><h3>${p.name}</h3><p>${p.type}</p></div></a>`).join('')
activateGallery()
const view=document.querySelector('#projectView')
function route(){
 const i=projects.findIndex(p=>location.hash==='#case-'+p.id),p=projects[i]
 const active=!view.hidden
 view.hidden=!p
 document.querySelector('main').hidden=!!p
 document.querySelector('footer').hidden=!!p
 if(!p){
  if(location.hash==='#lesson'){change(true);document.title='Урок ISU - atm.disign';view.replaceChildren();$('.workshop').scrollIntoView({behavior:'instant'});return}
  if(active&&location.hash==='#school'){change(true);window.scrollTo({top:0,behavior:'instant'});return}
  if(active){
   document.title='atm.disign - студия сайтов и школа вайбкодинга'
   change(false)
   const prev=grid.querySelector('[href="#case-'+view.dataset.id+'"]')
   if(document.body.classList.contains('reel'))window.restoreProject(prev);else prev.scrollIntoView({block:'center',behavior:'instant'});prev.focus({preventScroll:true})
   view.replaceChildren()
  }
  return
 }
 const next=projects[(i+1)%projects.length]
 document.title=p.name+' - atm.disign'
 view.dataset.id=p.id
 view.style.setProperty('--tone',p.color)
 view.innerHTML=`<div class="sheet"><div class="bar"><a href="#work" class="link">Все работы</a><button class="link similar">Обсудить похожий проект</button></div>
 <h1 tabindex="-1">${p.name}</h1><p>${p.type}</p>
 <img class="screen" src="cases/${p.id}.jpg" alt="Главная страница ${p.name}">
 </div><div class="story"><div class="copy"><h2>${p.intro}</h2><p>${p.body}</p></div>
 <img src="cases/${p.id}-details.jpg" alt="${p.title}">
 <div class="copy"><h2>${p.title}</h2><p>${p.detail}</p></div>
 ${p.extra?`<figure class="${p.id}"><img src="cases/${p.extra}.jpg" alt=""><figcaption>${p.note}</figcaption></figure>`:''}
 ${p.id==="isu"?`<a class="try" href="#lesson">Попробовать анимацию ISU в школе</a>`:""}<div class="end"><button class="cta similar">Обсудить похожий проект</button>${p.url?`<a class="link" href="${p.url}" target="_blank" rel="noopener">Открыть сайт</a>`:''}</div></div>
 <a class="next" style="background:${next.color}" href="#case-${next.id}">Следующий проект<strong>${next.name}</strong></a>`
 if(!slow.matches){view.querySelector('.sheet').animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'});view.querySelectorAll('.story img,.copy').forEach(el=>appear.observe(el))}
 view.querySelectorAll('.similar').forEach(button=>button.onclick=()=>{
  const select=document.querySelector('select')
  select.value=i===2?'Интернет-магазин':'Сайт компании'
  const field=document.querySelector('textarea')
  if(!field.value||field.value===field.dataset.auto)field.value=field.dataset.auto='Мне понравился проект '+p.name+'. '
  document.querySelector('dialog').showModal()
 })
 window.scrollTo({top:0,behavior:'instant'})
 view.querySelector('h1').focus({preventScroll:true})
}
const appear=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 appear.unobserve(target)
 if(!slow.matches)target.animate([{opacity:.15,transform:'translateY(40px)',clipPath:'inset(0 0 15% 0)'},{opacity:1,transform:'none',clipPath:'inset(0 0 0 0)'}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)'})
}),{threshold:.08})
all('.bench,.lab,.offer h2,.workshop h2').forEach(el=>appear.observe(el))
window.addEventListener('hashchange',()=>{
 if(document.startViewTransition&&!slow.matches&&(!view.hidden||location.hash.startsWith('#case-')))document.startViewTransition(route)
 else route()
})
route()
window.addEventListener('pageshow',()=>{
 if(location.hash==='#lesson') requestAnimationFrame(()=>document.querySelector('.workshop').scrollIntoView({behavior:'instant'}))
})
