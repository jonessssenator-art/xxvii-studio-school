;(()=>{
const hero=$('.hero'),title=hero.querySelector('h1')
const cards=all('.piece'),footer=$('footer')
const sections=all('.offer,.workshop,.case')
const enabled=matchMedia('(min-height:621px) and (prefers-reduced-motion:no-preference)')
const clamp=x=>Math.max(0,Math.min(x,1))
function ease(x){x=clamp(x);return x*x*(3-2*x)}
let h,w,cx,cy,queued=false,active=-1
const film=$('.piece video')
let playing=false
function playback(on){
 if(playing===on)return
 playing=on
 if(on){film.muted=true;film.play().catch(()=>{playing=false})}
 else film.pause()
}
const rail=document.createElement('nav')
rail.setAttribute('aria-label','Перейти к проекту')
rail.className='rail'
grid.append(rail)
function jump(i){
 if(!enabled.matches)return
 window.scrollTo({top:(i+1.08)*h,behavior:'instant'})
 paint()
}
cards.forEach((card,i)=>{
 card.insertAdjacentHTML('beforeend','<div class="slate"><span>Избранные проекты</span><i></i><span>0'+(i+1)+' / 04</span></div>')
 const link=document.createElement('button')
 link.setAttribute('aria-label',projects[i].name)
 link.onclick=()=>jump(i)
 rail.append(link)
 card.addEventListener('pointermove',e=>{
  if(!enabled.matches||e.pointerType!=='mouse')return
  card.style.setProperty('--cx',Math.min(w*.84,Math.max(w*.16,e.clientX))+'px')
  card.style.setProperty('--cy',Math.min(h*.68,Math.max(h*.24,e.clientY))+'px')
  card.classList.add('tracking')
 })
 card.addEventListener('pointerleave',()=>card.classList.remove('tracking'))
})
function measure(){
 document.body.classList.toggle('reel',enabled.matches)
 if(view.hidden===false){playback(false);return}
 title.style.transform='none'
 const r=title.querySelector('span').getBoundingClientRect(),t=title.getBoundingClientRect(),b=hero.getBoundingClientRect()
 h=b.height;w=b.width;cx=r.left+r.width/2;cy=r.top-b.top+r.height/2+parseFloat(getComputedStyle(title).fontSize)*.29
 hero.querySelector('canvas').goalX=cx/w*2-1
 hero.querySelector('canvas').goalY=1-cy/h*2
 title.style.setProperty('--pivot',(cx-t.left)+'px '+(cy-t.top+b.top)+'px')
 title.style.transform=''
 if(!enabled.matches){
  for(const node of [hero.querySelector('header'),$('.bottom'),title,...cards,...all('.piece .poster,.legend,.slate,.offer details,.offer h2,.workshop h2,.case h2,footer h2,.bench,.lab')]){
   node.style.cssText='';node.removeAttribute('inert')
  }
  active=-1
  $('#course').style.clipPath=''
  grid.style.cssText=''
  playback(false)
  return
 }
 paint()
}
function paint(){
 queued=false
 if(!enabled.matches||!view.hidden||!h)return
 const y=Math.max(0,scrollY/h)
 playback(!school&&y>.025&&y<2)
 const f=footer.getBoundingClientRect()
 const ahead=sections.filter(s=>s.offsetHeight).map(s=>[s,s.getBoundingClientRect().top])
 const lead=ease(y/.87)
 hero.style.setProperty('--cue',1-ease(y/.22))

 title.style.transform='scale('+(1+lead*2.35)+')'
 title.style.opacity=1-ease((y-.24)/.54)
 for(const el of [hero.querySelector('header'),$('.bottom')]){
  el.style.opacity=1-ease(y/.35)
  el.inert=y>.32
 }
 if(school){
   const iris=ease(y/.92)
   $('#course').style.clipPath=iris>=1?'none':'circle('+iris*Math.hypot(w,h)+'px at '+cx+'px 0)'
 }
 const idx=school||y>5.35?-1:Math.min(3,Math.floor(y-.53))
 if(idx!==active){
  active=idx
  cards.forEach((card,i)=>{
   card.classList.toggle('current',i===idx)
   card.inert=i!==idx
   rail.children[i].setAttribute('aria-current',i===idx)
  })
 }
 rail.hidden=idx<0
 cards.forEach((card,i)=>{
  const t=y-i
  const show=!school&&y<5.36&&t>0&&(t<2||i===3)
  card.style.visibility=show?'visible':'hidden'
  if(!show)return
  const a=ease((t-.05)/.91),leave=ease((t-1.09)/.88)
  const poster=card.querySelector('.poster')
  card.style.setProperty('--progress',clamp(t/2))
  card.style.setProperty('--played',clamp((y-.45)/4))
  const far=110*(1-a)
  let mask
  if(i===0)mask='circle('+a*Math.hypot(Math.max(cx,w-cx),Math.max(cy,h-cy))+'px at '+cx+'px '+cy+'px)'
  if(i===1)mask='polygon('+far+'% 0,100% 0,100% 100%,'+(far-28*Math.sin(a*Math.PI))+'% 100%)'
  if(i===2)mask='inset('+42*(1-a)+'% '+50*(1-a)+'% round '+(1-a)*22+'vw)'
  if(i===3)mask='circle('+a*Math.hypot(w*.79,h*.76)+'px at 76% 74%)'
  card.style.clipPath=a===1?'none':mask
  poster.style.transform='scale('+(1+.36*(1-a)+.17*leave)+') rotate('+((i===1?0:i===2?14:-6)*(1-a))+'deg)'
  const showText=ease((t-.56)/.42)*(1-ease((t-1.25)/.47))
  const legend=card.querySelector('.legend')
  legend.style.opacity=showText
  legend.style.transform='translateY('+((1-showText)*55)+'px)'
  card.querySelector('.slate').style.opacity=showText
 })
 if(!school&&y<5.4){
  const out=ease((y-4.34)/.91)
  grid.style.transform='scale('+(1-.15*out)+')'
  grid.style.borderRadius=5*out+'vw'
 }
 for(const [section,top] of ahead){
  if(top>h*1.1||top< -2*h)continue
  const a=ease((h-top)/(.74*h))
  section.style.setProperty('--corner',9*(1-a)+'vw')
  const heading=section.querySelector('h2')
  heading.style.transform='translateX('+((1-a)*10)+'vw)'
  const inner=section.querySelector('.bench,.lab')
  if(inner)inner.style.transform='perspective(1200px) rotateX('+((1-a)*16)+'deg) scale('+(1-.12*(1-a))+')'
  section.querySelectorAll('details').forEach((el,i)=>{
   const q=ease((h-top)/h*1.55-.13*i)
   el.style.transform='translateX('+((1-q)*12)+'vw)'
  })
 }
 const end=ease((h-f.top)/Math.min(h,f.height))
 screens[2].fold=end
 footer.style.setProperty('--radius',end*125+'%')
 footer.querySelector('h2').style.transform='translateY('+((1-end)*80)+'px)'
}
function request(){
 if(!queued){requestAnimationFrame(paint);queued=true}
 if(active>=0)cards[active].classList.remove('tracking')
}
addEventListener('scroll',request,{passive:true})
addEventListener('resize',measure)
enabled.addEventListener('change',measure)
new ResizeObserver(measure).observe(hero)
new MutationObserver(measure).observe(view,{attributes:true,attributeFilter:['hidden']})
new MutationObserver(measure).observe($('#work'),{attributes:true,attributeFilter:['hidden']})
$('.bottom .link').addEventListener('click',e=>{
 if(!enabled.matches||school)return
 e.preventDefault()
 history.pushState(null,'','#work')
 window.scrollTo({top:h*1.07,behavior:'smooth'})
})
document.fonts.ready.then(measure)
setTimeout(measure,2000)
measure()
if(location.hash==='#work')requestAnimationFrame(()=>jump(0))
window.restoreProject=card=>{measure();jump(cards.indexOf(card))}
})()
