const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const slow=matchMedia('(prefers-reduced-motion: reduce)'), tabs=all('nav button')
const chat=t=>'https://t.me/xxviiexe?text='+encodeURIComponent(t)
let school=false,dirty=true,px=.5,py=.5,x=.5,y=.5,last=-100,phase=0
const intro=!location.hash&&!slow.matches&&scrollY===0
let start=performance.now(),finished=!intro,unfold=finished?1:0
function finish(){finished=true;unfold=1;document.body.classList.add('ready')}
if(intro){
 document.body.classList.add('intro')
 let dot=$('.hero h1 span')
 function locate(){
 const rect=dot.getBoundingClientRect()
 const em=parseFloat(getComputedStyle(dot).fontSize)
 const move=getComputedStyle(dot.parentElement).transform
 const offset=move==='none'?0:new DOMMatrix(move).m42
 document.body.style.setProperty('--dotScale',em*.15/22)
 document.body.style.setProperty('--targetX',rect.left+rect.width/2-innerWidth/2+'px')
 document.body.style.setProperty('--targetY',rect.top+rect.height/2+em*.29-offset-$('.hero').clientHeight/2+'px')
 }
 locate();document.fonts.ready.then(locate)
 for(const evt of ['wheel','touchstart','keydown','pointerdown'])addEventListener(evt,finish,{once:true,passive:true})
 setTimeout(finish,1950)
}else finish()
const screens=all('canvas').map(c=>{
 let render
 try{render=ribbon(c)}catch(e){console.warn(e)}
 if(!render&&!c.getContext('2d')){
  const replacement=c.cloneNode(false);c.replaceWith(replacement);c=replacement
 }
 const item={c,render,g:render?null:c.getContext('2d'),visible:false}
 new IntersectionObserver(([entry])=>{item.visible=entry.isIntersecting;dirty=true}).observe(c)
 new ResizeObserver(()=>{
  const d=Math.min(devicePixelRatio,1.65)
  item.w=c.clientWidth;item.h=c.clientHeight;c.width=item.w*d;c.height=item.h*d;item.g?.setTransform(d,0,0,d,0,0);dirty=true
 }).observe(c)
 return item
})
function change(next){
 school=next;dirty=true
 document.body.classList.toggle('school',school)
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',school===Boolean(i)))
 $('#work').hidden=school;$('#course').hidden=!school
 $('.bottom p').innerHTML=school?'Вайбкодинг и программирование<br>на проектах студии.':'Сайты и веб-приложения<br>от дизайна до запуска.'
 $('.bottom .link').href=school?'#course':'#work'
 $('.bottom .link').textContent=school?'Пробный урок':'Проекты'
 $('.bottom .cta').textContent=school?'Хочу учиться':'Заказать сайт'
 $('footer h2').textContent=school?'Начнём учиться?':'Обсудим проект?'
 $('footer .cta').textContent=school?'Узнать цену и записаться':'Обсудить проект'
 $('#other').textContent=school?'Перейти в студию':'Перейти в школу'
 if(!slow.matches)$('.bottom').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})
}
function switchTo(next){change(next);history.replaceState(null,'',next?'#school':'#studio')}
tabs.forEach((b,i)=>b.onclick=()=>switchTo(!!i))
$('#other').onclick=()=>{switchTo(!school);window.scrollTo(0,0)}
if(['#school','#course'].includes(location.hash))change(true)
addEventListener('hashchange',()=>{if(location.hash==='#course')change(true);if(location.hash==='#work')change(false)})
$('.hero').onpointermove=e=>{if(!slow.matches){x=e.clientX/innerWidth;y=(e.clientY-e.currentTarget.getBoundingClientRect().top)/e.currentTarget.offsetHeight}}
$('.hero').onpointerleave=()=>x=y=.5
const amp=$('#amp'),lines=$('#lines')
function update(){dirty=true;$('.lab output').value=(amp.value/100).toFixed(2);all('.lab output')[1].value=lines.value}
amp.oninput=lines.oninput=update
$('#reset').onclick=()=>{amp.value=100;lines.value=108;update()}
function wave({g,w,h},lab){
 g.clearRect(0,0,w,h)
 const n=school?+lines.value:108,k=(school?amp.value/100:1)*(lab?.78:1)
 const count=Math.max(56,Math.ceil(w/12))
 g.globalCompositeOperation='lighter'
 for(let j=0;j<n;j++){
  const v=j/n
  g.beginPath()
  for(let i=0;i<=count;i++){
   let u=i/count
   const a=.19*Math.sin(u*5.4+phase+v*1.6)+.14*Math.sin(7*u+2.6-phase*.63-v*1.4)+.20*(v-.5)+.12*Math.cos(3*u+phase*.4+v*3.4)+.21*(py-.5)*Math.exp(-16*(u-px)**2)
   g.lineTo(u*w,(.5+a*k)*h)
  }
  g.lineWidth=1.1;g.strokeStyle='hsla('+(school?5+v*22:234-v*24)+',100%,'+(40+v*20)+'%,'+(.26+.60*v)+')';g.stroke()
 }
}
function draw(t){
 requestAnimationFrame(draw)
 if((slow.matches&&!dirty)||t-last<15||!dirty&&!screens.some(s=>s.visible))return
 const refresh=dirty;last=t;dirty=false;px+=(x-px)*.065;py+=(y-py)*.065;phase=slow.matches?0:t*.00016
 screens.forEach((s,i)=>{if((refresh||s.visible)&&s.w){
 if(!finished)unfold=1-Math.pow(1-Math.min(1,Math.max(0,(t-start-540)/1220)),4)
 if(!i&&scrollY>innerHeight*1.1&&!school)return
 if(s.render)s.render(phase*2.2,i===2?(s.fold??1):i?1:unfold,i?0:Math.min(1,scrollY/innerHeight),px,py,school,school?+lines.value:42,school?amp.value/100:1,slow.matches)
 else if(s.g)wave(s,i)
 }})
}
requestAnimationFrame(draw)
const dialog=$('dialog')
all('[data-inquiry]').forEach(b=>b.onclick=()=>{
 if(school){location.href=chat('Привет! Хочу записаться на обучение вайбкодингу в atm.disign. Подскажите стоимость, формат и дату старта.');return}
 if($('textarea').value===$('textarea').dataset.auto)$('textarea').value=''
 $('select').value=b.closest('details')?.querySelector('summary').textContent||'Помогите выбрать'
 dialog.showModal()
})
$('#close').onclick=()=>dialog.close()
$('form').onsubmit=e=>{
 e.preventDefault()
 location.href=chat('Привет! Хочу обсудить проект с atm.disign. '+$('select').value+'. '+$('textarea').value.trim())
}
all('a[href="#top"]').forEach(a=>a.onclick=e=>{
 e.preventDefault();history.replaceState(null,'',school?'#school':'#studio');window.scrollTo(0,0)
})
