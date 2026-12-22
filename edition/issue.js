const all=q=>[...document.querySelectorAll(q)],view=$('#project'),cards=all('.spread')
let current,waiting=false
const reveal=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  if(motion.matches)e.target.animate([{transform:'translateY(45px) scale(.96)',opacity:.1},{transform:'none',opacity:1}],{duration:780,easing:'cubic-bezier(.16,1,.3,1)'})
  reveal.unobserve(e.target)
 }
})
function story(p){
 const i=projects.indexOf(p),next=projects[(i+1)%projects.length]
 const shot=(file,alt)=>`<div class="shot"><img src="${shots+file}.jpg" alt="${alt}"></div>`
 view.style.setProperty('--tone',p.color)
 view.style.setProperty('--next',next.color)
 view.innerHTML=`<div class="bar"><a href="#work-${p.id}">← Все работы</a><button data-brief="${p.id==='isu'?'Интернет-магазин':'Сайт'}">Обсудить проект ↗</button></div>
 <div class="feature">${artwork(p.id)}<div class="folio"><i>0${i+1}</i><span>${p.name}</span></div><div class="legend">${p.type}</div></div>
 <div class="prose"><h2>${p.intro}</h2><p>${p.body}</p></div>
 ${shot(p.id,'Первый экран '+p.name)}
 <div class="prose"><h2>${p.title}</h2><p>${p.detail}</p></div>
 ${shot(p.id+'-details',p.title)}
 ${p.extra?'<div class="pair"><img src="'+shots+p.extra+'.jpg" alt="'+p.name+'"><p>'+p.note+'</p></div>':''}
 <div class="after"><button data-brief="${p.id==='isu'?'Интернет-магазин':'Сайт'}">Хочу похожий проект ↗</button>
 ${p.id==='isu'?'<a href="#product">Собрать обложку в школе ↗</a>':''}
 ${p.url?'<a target="_blank" rel="noopener" href="'+p.url+'">Открыть сайт ↗</a>':''}</div>
 <a class="next" href="#case-${next.id}">Следующий проект<strong>${next.name} <span>↗</span></strong></a>`
 view.querySelectorAll('.shot img').forEach(image=>{
  const link=document.createElement('a')
  link.href=image.src;link.target='_blank';link.rel='noopener'
  link.setAttribute('aria-label','Увеличить: '+image.alt)
  image.replaceWith(link);link.append(image)
 })
 reveal.disconnect()
 all('.shot img,.prose,.pair').forEach(el=>reveal.observe(el))
}
function route(){
 const hash=location.hash
 const p=projects.find(item=>hash==='#case-'+item.id)
 const was=current
 current=p
 $('main').hidden=!!p;view.hidden=!p
 document.title=p?p.name+' | atm.disign':'atm.disign | Студия и школа'
 $('#up').href=p?hash:'#top'
 if(p){
  if(school)show(false)
  story(p)
  scrollTo({top:0,behavior:'instant'})
  view.tabIndex=-1;view.focus({preventScroll:true})
 }else{
  view.replaceChildren()
  const studying=['#course','#solo','#mentor','#plans','#trial','#lesson','#school','#product','#letters','#shape','#program'].includes(hash)
  if(hash!=='#top'&&school!==studying)show(studying)
  fit()
  const target=['#studio','#school'].includes(hash)?topPanel:document.getElementById(hash.slice(1))||topPanel
  if(cards.includes(target)){
   const top=$('.spreads').getBoundingClientRect().top+scrollY+cards.indexOf(target)*target.offsetHeight
   scrollTo({top,behavior:was?'instant':'auto'})
  }else if(was||hash==='#school'||hash==='#studio'||!hash||!target.offsetWidth)target.scrollIntoView({behavior:'instant'})
  if(was&&target.matches('a'))target.focus({preventScroll:true})
 }
 paint()
}
addEventListener('hashchange',()=>{
 if((current||location.hash.startsWith('#case-'))&&motion.matches&&document.startViewTransition)document.startViewTransition(route)
 else route()
})
$('#up').onclick=e=>{if(current){e.preventDefault();scrollTo(0,0)}}
$('#backStudio').onclick=()=>{select(false);scrollTo({top:0,behavior:'instant'})}
const clamp=v=>Math.min(1,Math.max(0,v))
function paint(){
 waiting=false
 if(school&&!current)all('.chapter').forEach(el=>{
  const edge=clamp(el.getBoundingClientRect().top/innerHeight)
  el.style.setProperty('--edge',edge*edge)
 })
 const box=$('.spreads').getBoundingClientRect()
 const height=cards[0].offsetHeight
 const focus=motion.matches&&innerHeight>500&&height? -box.top/height:0
 cards.forEach((card,i)=>{
  card.style.setProperty('--p',motion.matches?clamp(.5+(focus-i)*.5):.5)
  card.style.setProperty('--exit',i===3?0:clamp(focus-i))
 })
 all('video').forEach(v=>{
  const r=v.getBoundingClientRect()
  const play=motion.matches&&r.height&&r.bottom>0&&r.top<innerHeight&&(current||focus<1)
  if(play&&v.paused){v.muted=true;v.play().catch(()=>{})}
  if(!play&&!v.paused)v.pause()
 })
}
function schedule(){if(!waiting){waiting=true;requestAnimationFrame(paint)}}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
new ResizeObserver(schedule).observe($('main'))
for(const card of cards){
 card.onpointermove=e=>{
  if(!motion.matches||e.pointerType!=='mouse')return
  card.style.setProperty('--dx',(e.clientX/innerWidth-.5)*60+'px')
  card.style.setProperty('--dy',(e.clientY/innerHeight-.5)*40+'px')
 }
 card.onpointerleave=()=>{card.style.removeProperty('--dx');card.style.removeProperty('--dy')}
}
$('.labscene').innerHTML=artwork('isu')
function product(){
 const a=$('#tilt').value+'deg',z=$('#zoom').value/100
 $('#angle').value=$('#tilt').value+'°';$('#size').value=$('#zoom').value+'%'
 $('.labscene').style.setProperty('--angle',a);$('.labscene').style.setProperty('--size',z)
 $('#product pre').textContent='transform: rotate('+a+') scale('+z+');'
}
$('#tilt').oninput=$('#zoom').oninput=product
$('#reset').onclick=()=>{$('#tilt').value=-14;$('#zoom').value=100;product()}
product()
let canvas=$('#shape canvas'),renderer,ctx,visible=false,raf=0
try{renderer=orbit(canvas,true)}catch{}
if(!renderer){
 const copy=canvas.cloneNode();canvas.replaceWith(copy);canvas=copy;ctx=canvas.getContext('2d')
}
function draw(t){
 raf=0
 if(!visible||!canvas.width)return
 const n=+$('#lines').value,k=$('#amp').value/100,time=motion.matches?t*.0004:0
 if(renderer)renderer(time,1,0,.5,.5,true,n,k,true)
 else flatOrbit({w:canvas.width,h:canvas.height,g:ctx},true,time,true,.5,.5,k,n)
 if(motion.matches)raf=requestAnimationFrame(draw)
}
function refresh(){if(!raf)raf=requestAnimationFrame(draw)}
new ResizeObserver(()=>{
 canvas.width=canvas.clientWidth*Math.min(devicePixelRatio,1.5)
 canvas.height=canvas.clientHeight*Math.min(devicePixelRatio,1.5);refresh()
}).observe(canvas)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()}).observe(canvas)
motion.addEventListener('change',()=>{refresh();schedule()})
function shape(){
 $('#radius').value=($('#amp').value/100).toFixed(2);$('#count').value=$('#lines').value
 $('#shape pre').textContent='const amplitude = '+$('#radius').value+';\nconst lines = '+$('#lines').value+';'
 refresh()
}
$('#amp').oninput=$('#lines').oninput=shape
$('#restore').onclick=()=>{$('#amp').value=100;$('#lines').value=108;shape()}
shape()
const modal=$('dialog')
function brief(type){
 $('select').value=type||'Помогите выбрать'
 const input=$('textarea')
 if(!input.value||input.value===input.dataset.auto)input.value=input.dataset.auto=current?'Мне понравился проект '+current.name+'. ':''
 modal.showModal()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-brief]')
 if(b)brief(b.dataset.brief)
})
$('#close').onclick=()=>modal.close()
$('#talk').onclick=()=>{if(school&&!current)$('#plans').scrollIntoView();else brief()}
$('.contact').onclick=e=>{if(!school){e.preventDefault();brief()}}
$('form').onsubmit=e=>{
 e.preventDefault()
 location.href='https://t.me/xxviiexe?text='+encodeURIComponent('Привет! Хочу обсудить проект. '+$('select').value+'. '+$('textarea').value.trim())
}
route()
