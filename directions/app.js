const $=q=>document.querySelector(q),motion=matchMedia('(prefers-reduced-motion:no-preference)')
const names=['Digital Luxury','Swiss Minimalism','Experimental Studio'],labels=['Студия','Школа']
const descriptions=['Титан, стекло и направленный свет','Строгая сетка и акцент на работах','Яркий цвет и живой персонаж']
const list=['Фрезер','Gudova Group','ISU Sport','Pound4Padel'],ids=['frezer','gudova','isu','padel']
let v,s
$('#choices').innerHTML=names.map((name,i)=>`<section><div class="heading"><h2>0${i+1} / ${name}</h2><span>${descriptions[i]}</span></div><div class="duo">${labels.map((label,j)=>`<a href="#${i+1}-${j}"><figure><img alt="" src="${i+1}${j}.jpg"></figure><figcaption>${label}<span>Открыть</span></figcaption></a>`).join('')}</div></section>`).join('')
const scene=$('#scene'),pet=$('#pet'),dialog=$('dialog')
function animate(el,frames,duration=950,delay=0){
 if(motion.matches)el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.16,.78,.2,1)'})
}
function fit(){
 let h=$('#swiss h1')
 if(h.offsetWidth)h.style.transform='scaleX('+scene.clientWidth*.937/h.offsetWidth+')'
}
function render(){
 const match=location.hash.match(/^#([123])-([01])$/)
 $('#gallery').hidden=!!match;$('#preview').hidden=!match
 if(dialog.open)dialog.close()
 if(!match){document.title='atm.disign / Три направления';return}
 v=+match[1];s=+match[2];scrollTo(0,0)
 document.title=names[v-1]+' / '+labels[s]
 scene.className='v'+v+(s?' school':'')
 $('#numbers').innerHTML=names.map((name,i)=>`<a aria-label="${name}" href="#${i+1}-${s}" class="${i+1===v?'on':''}">0${i+1}</a>`).join('')
 $('#direction').textContent=names[v-1]
 $('#studio').setAttribute('aria-pressed',!s);$('#school').setAttribute('aria-pressed',!!s)
 $('#contact').textContent=s?'Программа':innerWidth<720?'Контакты':'Обсудить проект'
 $('#action').textContent=s?'Пробный урок':'Смотреть проекты'
 $('.base p').innerHTML=s?'Свой сайт с ИИ за 4 недели.<br>Вайбкодинг с нуля.':'Дизайн и разработка<br>сайтов и приложений.'
 const word=s?'atm.school':'atm.disign'
 if(v===1){
  $('.caption small').textContent=s?'Школа вайбкодинга':'Независимая студия'
  $('.caption h1').innerHTML=word.split('').map((c,i)=>i>3?'<i><span>'+c+'</span></i>':'<span>'+c+'</span>').join('')
  document.querySelectorAll('.caption h1 span').forEach((el,i)=>animate(el,[{opacity:0,transform:'translateY(50%)'},{opacity:1,transform:'none'}],960,i*50))
  $('#shutters').innerHTML=s?Array.from({length:11},(_,i)=>'<i style="background-position:'+i*10+'% 50%;animation-delay:'+i*45+'ms"></i>').join(''):''
  animate($('.light img'),[{scale:1.16},{scale:1}],2200)
 }else if(v===2){
  $('.line strong').textContent=s?'Практика с кодом':'Избранные проекты'
  $('.line span').textContent=s?'01 / 03':'01 / 04'
  $('#swiss h1').innerHTML=word.replace('.','<i>.</i>')
  fit();document.fonts.ready.then(fit)
  $('#tiles').innerHTML=(s?['Типографика','Композиция','Геометрия']:list).map((text,i)=>`<button>${s?'<b>'+['Аа','ISU','{ }'][i]+'</b>':'<img alt="" src="../studio/art/'+['0.jpg','13.webp','2.webp','6.png'][i]+'">'}<span>${text}</span></button>`).join('')
  Array.from($('#tiles').children).forEach((el,i)=>{
   el.onclick=()=>s?lesson(i):project(i)
   el.onpointerenter=()=>$('.line span').textContent='0'+(i+1)+' / 0'+(s?3:4)
   animate(el,[{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0)'}],790,i*95)
  })
  animate($('#swiss h1'),[{translate:'-50% 0',opacity:0},{translate:'0 0',opacity:1}])
 }else{
  $('#play h1').innerHTML=s?'УЧИМ<br>КОДУ':'ДЕЛАЕМ<br>САЙТЫ'
  $('.sticker').textContent=s?'с ИИ!':'тащи меня!'
  pet.style.cssText=''
  animate(pet,[{scale:.1,rotate:'80deg'},{scale:1,rotate:'0deg'}])
 }
}
function popup(text){
 $('#content').innerHTML=text
 if(!dialog.open)dialog.showModal()
}
function project(i){
 popup('<h2>'+list[i]+'</h2><p>'+['Площадка для мероприятий','Строительная компания','Магазин спортивного питания','Падел-клуб'][i]+'</p><img alt="Главная страница проекта" src="../studio/cases/'+ids[i]+'.jpg"><button id="next">Следующий проект</button>')
 $('#next').onclick=()=>{project((i+1)%4);dialog.scrollTop=0}
}
function lesson(i){
 popup('<h2>'+['Типографика','Композиция','Геометрия'][i]+'</h2><p>'+['Меняй расстояние между буквами. Сравни, как читается название.','Поверни упаковку ISU и найди баланс в кадре.','Измени скругление углов, чтобы превратить квадрат в круг.'][i]+'</p><div id="demo">'+['atm.', '<img alt="ISU" style="width:80px;margin:0" src="../studio/art/4.webp">','<div style="width:110px;height:110px;margin:auto;background:#243eff"></div>'][i]+'</div><input aria-label="Изменить значение" type="range"><output></output>')
 const control=$('dialog input')
 control.oninput=()=>{
 const x=+control.value
 if(i===0)$('#demo').style.letterSpacing=(x-25)/250+'em'
 if(i===1)$('#demo img').style.transform='rotate('+(x-50)+'deg)'
 if(i===2)$('#demo div').style.borderRadius=x/2+'%'
 $('dialog output').textContent=['letter-spacing: '+(x-25)/250+'em','rotate: '+(x-50)+'deg','border-radius: '+x/2+'%'][i]
 }
 control.oninput()
}
$('#studio').onclick=()=>location.hash=v+'-0'
$('#school').onclick=()=>location.hash=v+'-1'
$('#action').onclick=()=>s?lesson(0):project(0)
$('#close').onclick=()=>dialog.close()
$('#contact').onclick=()=>popup(s?'<h2>Программа</h2><p>01　Идея и первый экран<br><br>02　Вёрстка и типографика<br><br>03　Движение и JavaScript<br><br>04　Проверка и запуск</p>':'<h2>Обсудить проект</h2><p>Напиши, какой сайт нужен и когда планируешь запуск.</p><br><a href="https://t.me/xxviiexe">Telegram · @xxviiexe</a>')
scene.onpointermove=e=>{
 if(v!==1||!motion.matches)return
 scene.style.setProperty('--x',(e.clientX/innerWidth-.5)*18+'px')
 scene.style.setProperty('--y',(e.clientY/innerHeight-.5)*12+'px')
}
pet.onpointerdown=e=>pet.setPointerCapture(e.pointerId)
pet.onpointermove=e=>{
 if(!pet.hasPointerCapture(e.pointerId))return
 pet.style.left=Math.max(12,Math.min(88,e.clientX/scene.clientWidth*100))+'%'
 pet.style.top=Math.max(25,Math.min(68,e.clientY/scene.clientHeight*100))+'%'
}
pet.onclick=()=>animate(pet,[{rotate:'0deg'},{rotate:'360deg'}],780)
addEventListener('hashchange',render);addEventListener('resize',fit);render()
