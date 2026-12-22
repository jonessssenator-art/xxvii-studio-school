const $=q=>document.querySelector(q),motion=matchMedia('(prefers-reduced-motion:no-preference)')
const header=$('h1'),word=header.textContent,style=document.documentElement.style
header.replaceChildren(...Array.from(word,(letter,i)=>{
 const el=document.createElement('span')
 el.textContent=letter
 if(motion.matches)el.animate([{transform:'translateY(45%) rotate(7deg)',clipPath:'inset(0 0 100%)'},{transform:'none',clipPath:'inset(0 -20% -25%)'}],{duration:790,delay:i*42,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})
 return el
}))
function update(){
 const deg=$('#tilt').value,scale=$('#zoom').value
 style.setProperty('--tilt',deg+'deg')
 style.setProperty('--zoom',scale/100)
 $('#deg').value=deg+'°';$('#pct').value=scale+'%'
}
function reset(){
 $('#tilt').value=-14;$('#zoom').value=100;update()
}
$('#tilt').oninput=$('#zoom').oninput=update
$('#reset').onclick=reset
function mode(edit){
 document.body.classList.toggle('learning',edit)
 document.body.classList.toggle('adjusted',!edit&&(+$('#zoom').value>103||Math.abs(+$('#tilt').value)>22))
 $('#school').setAttribute('aria-pressed',edit)
 $('#studio').setAttribute('aria-pressed',!edit)
 $('.info').hidden=edit;$('.edit').hidden=!edit
 $('.link').textContent=edit?'Продолжить урок ↗':'Все проекты ↗'
 $('.link').href=edit?'../studio/#lesson':'../studio/#work'
 $('#try').innerHTML=edit?'Посмотреть результат <span>→</span>':'Как сделана обложка? <span>→</span>'
 $('.contact').textContent=edit?'Хочу учиться ↗':'Обсудить проект ↗'
 $('.contact').href='https://t.me/xxviiexe?text='+encodeURIComponent(edit?'Привет! Хочу узнать об обучении':'Привет! Хочу обсудить проект')
 $('.identity span').innerHTML=edit?'Школа вайбкодинга<br>и программирования':'Дизайн и разработка<br>сайтов и приложений'
 style.setProperty('--dx','0px');style.setProperty('--dy','0px')
}
$('#try').onclick=()=>mode($('.edit').hidden)
$('#school').onclick=()=>mode(true)
$('#studio').onclick=()=>mode(false)
document.onpointermove=e=>{
 if(!motion.matches||!$('.edit').hidden||e.pointerType!=='mouse')return
 style.setProperty('--dx',32*(e.clientX/innerWidth-.5)+'px')
 style.setProperty('--dy',22*(e.clientY/innerHeight-.5)+'px')
}
if(location.hash==='#school')mode(true)
