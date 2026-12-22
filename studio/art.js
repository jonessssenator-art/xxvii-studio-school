const art={
 frezer:'<video muted playsinline loop preload="none" poster="art/0.jpg" src="art/vinyl-loop.mp4"></video><img class="scriptLogo" alt="" src="art/1.svg">',
 gudova:'<img class="land" src="art/13.webp" alt=""><img class="draft" src="art/11.webp" alt=""><div class="blueprint"></div><strong>GUDOVA<br>GROUP</strong>',
 isu:'<img class="land" src="art/2.webp" alt=""><img class="isuLogo" src="art/5.svg" alt=""><img class="jar" src="art/4.webp" alt="">',
 padel:'<strong>POUND<span>4</span><br>PADEL</strong><i></i><img class="rackets" src="art/6.png" alt="">'
}
function poster(id){return '<div aria-hidden="true" class="poster '+id+'">'+art[id]+'</div>'}
function activateGallery(){
 const items=all('.piece'),film=$('.piece video')
 const fine=matchMedia('(hover:hover) and (pointer:fine)')
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  let el=entry.target
  if(entry.isIntersecting)el.classList.add('seen')
  if(el.contains(film)&&!document.body.classList.contains('reel')){
   if(entry.isIntersecting&&!slow.matches){film.muted=true;film.play().catch(()=>{})}else film.pause()
  }
 }),{threshold:.1})
 items.forEach(el=>{
  observer.observe(el)
  el.onpointermove=e=>{
   if(!fine.matches||slow.matches)return
   const rect=el.getBoundingClientRect(),nx=(e.clientX-rect.left)/rect.width,ny=(e.clientY-rect.top)/rect.height
   el.style.setProperty('--dx',(nx-.5)*36+'px')
   el.style.setProperty('--dy',(ny-.5)*32+'px')
   
   
  }
  el.onpointerleave=()=>{el.style.setProperty('--dx','0px');el.style.setProperty('--dy','0px')}
 })
 let queued=false
 function paint(){
  queued=false
  if(slow.matches||document.body.classList.contains('reel'))return
  const h=innerHeight
  const frame=items.map(e=>e.getBoundingClientRect())
  frame.forEach((r,i)=>{
   if(r.bottom<0||r.top>h||!r.height)return
   const t=(h-r.top)/(h+r.height)
   items[i].style.setProperty('--progress',t.toFixed(3))
  })
  const scroll=Math.min(1,Math.max(0,scrollY/h))
  $('.hero').style.setProperty('--shift',scroll)
 }
 function request(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request);paint()
 const stage=$('.experiment'),tilt=$('#tilt'),depth=$('#depth')
 stage.innerHTML=poster('isu')
 function remix(){
  stage.style.setProperty('--angle',tilt.value+'deg')
  stage.style.setProperty('--size',depth.value/100)
  $('#angleValue').textContent=tilt.value+'deg';$('#sizeValue').textContent=(depth.value/100).toFixed(2)
 }
 tilt.oninput=depth.oninput=remix
 $('#restore').onclick=()=>{tilt.value=-12;depth.value=100;if(stage.classList.contains('running'))$('#play').click();remix()}
 $('#play').onclick=()=>{stage.classList.toggle('running');$('#state').value=stage.classList.contains('running')?'running':'paused';$('#play').textContent=stage.classList.contains('running')?'Остановить':'Запустить';$('#play').setAttribute('aria-pressed',String(stage.classList.contains('running')))}
 remix()
}
