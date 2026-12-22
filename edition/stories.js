const projects=[
 {id:'frezer',name:'Фрезер',type:'Сайт площадки для мероприятий',color:'#291311',intro:'Как показать зал, пока в нём ещё нет гостей?',body:'Организатору важно представить атмосферу вечера и понять, поместятся ли сцена, столы и зона встречи. Для площадки в бывшем Доме культуры мы соединили эти две задачи в одном маршруте.',title:'От музыки к планировке',detail:'На главной - виниловая пластинка с фирменной этикеткой «Фрезера». Ниже можно переключаться между зонами, сравнивать площадь и смотреть фотографии каждого помещения.',extra:'gallery',note:'В галерее собрали события, чтобы показать, как меняется зал со светом, сценой и гостями.'},
 {id:'gudova',name:'Gudova Group',type:'Корпоративный сайт · строительство',color:'#172d3a',intro:'Как выбрать подрядчика для сложного объекта?',body:'Строительный контроль, финансовое планирование и аудит нужны на разных этапах стройки. На сайте заказчик может начать со своей задачи или с похожего объекта.',title:'Опыт на конкретных объектах',detail:'В портфолио собраны государственные и коммерческие проекты. Фотографии и названия помогают быстро найти знакомый тип объекта и посмотреть, чем занималась команда.',extra:'services',note:'Услуги вынесли в раскрывающийся список. Заказчик видит все направления и открывает подробности только по нужному.'},
 {id:'isu',name:'ISU',type:'Интернет-магазин спортивного питания',color:'#162337',url:'https://isusport.ru/',intro:'От истории бренда к выбору продукта',body:'На первом экране горный пейзаж задаёт характер ISU. У покупателя два пути - познакомиться с историей бренда или сразу перейти к выбору спортивного питания.',title:'Что внутри одной упаковки',detail:'В каталоге рядом стоят разные вкусы протеина и креатин. Число порций, вес, состав порции и цена видны до добавления в корзину. Количество можно менять здесь же.'},
 {id:'padel',name:'POUND4PADEL',type:'Сайт падел-клуба · Махачкала',color:'#0d234d',url:'https://pound-4-padel.ru/',intro:'У каждого игрока свой старт',body:'Кому-то нужен свободный корт на вечер, а кто-то впервые слышит о паделе. Для постоянных игроков вынесли бронирование в шапку. Новичкам предложили выбрать, как они хотят сыграть.',title:'Кто стоит за клубом',detail:'В разделе о команде можно открыть историю каждого из основателей клуба. Крупные портреты задают ритм, а подробности появляются по выбору посетителя.',extra:'../mobile',note:'На телефоне сразу под обложкой можно выбрать первую игру, занятие с тренером или матч с друзьями.'}
]
const artPath='../studio/art/',shots='../studio/cases/'
const art={
 frezer:'<video muted playsinline loop preload="none" poster="'+artPath+'0.jpg" src="'+artPath+'vinyl-loop.mp4"></video><img class="script" src="'+artPath+'1.svg" alt="">',
 gudova:'<img class="land" src="'+artPath+'13.webp" alt=""><img class="draft" src="'+artPath+'11.webp" alt=""><b>Gudova<br><i>Group</i></b>',
 isu:'<img class="land" src="'+artPath+'2.webp" alt=""><img class="isuMark" src="'+artPath+'5.svg" alt=""><img class="jar" src="'+artPath+'4.webp" alt="">',
 padel:'<b>Pound<span>4</span><br><i>Padel</i></b><img class="rackets" src="'+artPath+'6.png" alt=""><div class="ball"></div>'
}
function artwork(id){return '<div aria-hidden="true" class="art '+id+'">'+art[id]+'</div>'}
function panel(p,i){
 return `<a class="spread" id="work-${p.id}" href="#case-${p.id}">
 <div class="frame">${artwork(p.id)}
 <div class="folio"><i>0${i+1}</i><span>${p.name}</span><small> / 04</small></div>
 <div class="legend"><span>${p.type}</span><span class="open">Открыть кейс <b>↗</b></span></div>
 </div></a>`
}
document.querySelector('.spreads').innerHTML=projects.map(panel).join('')
document.querySelector('.index').innerHTML=projects.map((p,i)=>`<a href="#work-${p.id}"><i>0${i+1}</i>${p.name}</a>`).join('')
