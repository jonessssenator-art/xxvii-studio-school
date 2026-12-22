const $=q=>document.querySelector(q),motion=matchMedia('(prefers-reduced-motion:no-preference)')
const topPanel=$('#top'),title=$('h1'),sample=$('#sample')
let school=false
function split(el,text){
 el.setAttribute('aria-label',text)
 el.replaceChildren(...Array.from(text,c=>{
  const span=document.createElement('span')
  span.className='glyph';span.textContent=c;span.setAttribute('aria-hidden','true')
  return span
 }))
}
function fit(){title.style.setProperty('--fit',Math.min(1.25,topPanel.clientWidth*.94/title.offsetWidth))}
function run(el,explicit=false){
 if(!motion.matches&&!explicit)return
 const duration=+$('#duration').value,delay=+$('#gap').value
 Array.from(el.children).forEach((letter,i)=>{
  letter.getAnimations().forEach(a=>a.cancel())
  letter.animate([{transform:'translateY(88%) rotate(9deg)',opacity:0,clipPath:'inset(0 -35% 100%)'},{transform:'none',opacity:1,clipPath:'inset(-20% -35% -30%)'}],{duration,delay:delay*i,fill:'backwards',easing:'cubic-bezier(.16,.8,.2,1)'})
 })
}
function show(next,play=true){
 school=next;$('#talk span').textContent=school?'Выбрать тариф':'Обсудить проект';$('#hint').textContent=school?'atm.school':'atm.disign'
 document.body.classList.toggle('school',school)
 $('#school').setAttribute('aria-pressed',school);$('#studio').setAttribute('aria-pressed',!school)
 $('#work').hidden=school;$('#lesson').hidden=!school
 $('.base p').innerHTML=school?'Свой сайт с ИИ за 4 недели<br>Вайбкодинг с нуля':'Дизайн и разработка<br>сайтов и приложений'
 $('.down').innerHTML=(school?'О курсе':'Смотреть проекты')+' <span>↓</span>'
 $('.down').href=school?'#lesson':'#work'
 $('.contact').textContent=school?'Тарифы ↓':'Обсудить проект ↗'
 $('.contact').href=school?'#plans':'https://t.me/xxviiexe?text='+encodeURIComponent(school?'Привет! Хочу узнать об обучении в atm.disign.':'Привет! Хочу обсудить проект с atm.disign.')
 split(title,school?'atm.school':'atm.disign')
 fit()
 if(play)run(title)
}
function select(next){
 history.replaceState(null,'',next?'#school':'#studio')
 show(next)
}
$('#studio').onclick=()=>select(false)
$('#school').onclick=()=>select(true)
$('#switch').onclick=()=>{select(true);scrollTo({top:0,behavior:'instant'})}
$('#apply').onclick=()=>{scrollTo({top:0,behavior:'instant'});history.replaceState(null,'','#school');run(title,true)}
function update(){
 const d=$('#duration').value,g=$('#gap').value
 $('#time').value=d+' мс';$('#delay').value=g+' мс'
 $('pre').textContent='duration: '+d+',\ndelay: '+g+' * index'
}
$('#gap').oninput=$('#duration').oninput=update
$('#gap').onchange=$('#duration').onchange=()=>run(sample,true)
$('#play').onclick=()=>run(sample,true)
update();split(sample,'disign')
const initial=()=>show(['#course','#trial','#solo','#mentor','#plans','#school','#lesson','#product','#letters','#program','#shape'].includes(location.hash))
initial()
if(location.hash==='#lesson')$('#lesson').scrollIntoView({behavior:'instant'})
addEventListener('hashchange',()=>{if(location.hash==='#studio'||location.hash==='#school')initial()})
document.fonts.ready.then(fit)
addEventListener('resize',fit)
if(motion.matches){
 $('.portrait').animate([{clipPath:'inset(45% 36% 45% 36%)'},{clipPath:'inset(0)'}],{duration:1080,easing:'cubic-bezier(.76,0,.12,1)'})
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  if(e.target===sample)run(sample)
  else e.target.animate([{opacity:0,transform:'translateY(36px)'},{opacity:1,transform:'none'}],{duration:720,easing:'cubic-bezier(.2,.8,.2,1)'})
  observer.unobserve(e.target)
 }))
 document.querySelectorAll('.rubric h2,.services .statement,.chapter h2,#sample').forEach(el=>observer.observe(el))
}
topPanel.onpointermove=e=>{
 if(!motion.matches||e.pointerType!=='mouse')return
 topPanel.style.setProperty('--x',(e.clientX/innerWidth-.5)*-22+'px')
 topPanel.style.setProperty('--y',(e.clientY/innerHeight-.5)*-16+'px')
}
function scrolled(){topPanel.style.setProperty('--shift',motion.matches?Math.min(1,scrollY/topPanel.offsetHeight):0)}
addEventListener('scroll',scrolled,{passive:true});scrolled()
