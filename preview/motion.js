const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const slow=matchMedia('(prefers-reduced-motion: reduce)'), tabs=all('nav button')
const chat=t=>'https://t.me/xxviiexe?text='+encodeURIComponent(t)
let school=false,dirty=true,px=.5,py=.5,x=.5,y=.5,last=-100,phase=0
const screens=all('canvas').map(c=>{
 const item={c,g:c.getContext('2d'),visible:false}
 new IntersectionObserver(([entry])=>{item.visible=entry.isIntersecting;dirty=true}).observe(c)
 new ResizeObserver(()=>{
  const d=Math.min(devicePixelRatio,1.65)
  item.w=c.clientWidth;item.h=c.clientHeight;c.width=item.w*d;c.height=item.h*d;item.g.setTransform(d,0,0,d,0,0);dirty=true
 }).observe(c)
 return item
})
function change(next){
 school=next;dirty=true
 document.body.classList.toggle('school',school)
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',school===Boolean(i)))
 $('#work').hidden=school;$('#course').hidden=!school
 $('.bottom p').innerHTML=school?'Создавайте сайты с ИИ и учитесь<br>самостоятельно менять код.':'Проектируем и разрабатываем сайты<br>и веб-приложения для бизнеса.'
 $('.bottom .link').href=school?'#course':'#work'
 $('.bottom .link').textContent=school?'Пробный урок':'Смотреть работы'
 $('.bottom .cta').textContent=school?'Хочу учиться':'Обсудить проект'
 $('footer h2').textContent=school?'Начнём учиться?':'Есть задача?'
 $('footer .cta').textContent=school?'Узнать цену и записаться':'Обсудить проект'
 $('#other').textContent=school?'Перейти в студию':'Перейти в школу'
 if(!slow.matches)$('.bottom').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})
}
function switchTo(next){change(next);history.replaceState(null,'',next?'#school':'#studio')}
tabs.forEach((b,i)=>b.onclick=()=>switchTo(!!i))
$('#other').onclick=()=>{switchTo(!school);window.scrollTo(0,0)}
if(['#school','#course'].includes(location.hash))change(true)
addEventListener('hashchange',()=>{if(location.hash==='#course')change(true);if(location.hash==='#work')change(false)})
$('.hero').onpointermove=e=>{if(!slow.matches){x=e.clientX/innerWidth;y=(e.clientY+scrollY)/$('.hero').offsetHeight}}
$('.hero').onpointerleave=()=>x=y=.5
const amp=$('#amp'),lines=$('#lines')
function update(){dirty=true;$('output').value=(amp.value/100).toFixed(2);all('output')[1].value=lines.value}
amp.oninput=lines.oninput=update
$('#reset').onclick=()=>{amp.value=100;lines.value=108;update()}
function wave({g,w,h},lab){
 g.clearRect(0,0,w,h)
 const n=school?+lines.value:108,k=(school?amp.value/100:1)*(lab?.78:1)
 const count=Math.max(64,Math.ceil(w/10))
 g.globalCompositeOperation='lighter'
 for(let j=0;j<n;j++){
  const v=j/n
  g.beginPath()
  for(let i=0;i<=count;i++){
   let u=i/count
   const a=.19*Math.sin(u*6+phase*.6+v*2)+.17*Math.cos(4*u-2.8*v+phase)+.27*(v-.5)+.095*Math.sin(10*u+v*3+phase)+.32*(py-.5)*Math.exp(-25*(u-px)**2)
   g.lineTo(u*w,(.5+a*k)*h)
  }
  g.lineWidth=.85;g.strokeStyle='hsla('+(school?5+v*22:234-v*24)+',100%,'+(40+v*20)+'%,'+(.14+.58*v)+')';g.stroke()
 }
}
function draw(t){
 requestAnimationFrame(draw)
 if((slow.matches&&!dirty)||t-last<33||!dirty&&!screens.some(s=>s.visible))return
 const refresh=dirty;last=t;dirty=false;px+=(x-px)*.1;py+=(y-py)*.1;phase=slow.matches?0:t*.00024
 screens.forEach((s,i)=>{if((refresh||s.visible)&&s.w)wave(s,i)})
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
if(!slow.matches){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.animate([{transform:'translateY(12%) scale(.97)',opacity:0},{transform:'none',opacity:1}],{duration:760,delay:entry.target.classList.contains('phone')?110:0,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})
   reveal.unobserve(entry.target)
  }
 },{threshold:.12})
 all('.piece').forEach(el=>reveal.observe(el))
}
