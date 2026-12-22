const signup=$('#signup')
let selected
all('[data-plan]').forEach(button=>button.onclick=()=>{
 selected=button.dataset.plan
 $('#format').textContent=selected
 $('#quote').textContent='Предварительная цена за курс · '+button.closest('article').querySelector('strong').textContent
 signup.showModal()
})
$('#dismiss').onclick=()=>signup.close()
$('#signup form').onsubmit=e=>{
 e.preventDefault()
 const idea=$('#signup textarea').value.trim()
 location.href='https://t.me/xxviiexe?text='+encodeURIComponent('Привет! Интересует курс atm.school, тариф «'+selected+'». Подскажите дату старта, итоговую стоимость и условия доступа.'+(idea?' Мой проект: '+idea:''))
}
const enter=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 if(motion.matches)target.animate([{opacity:0,transform:'translateY(38px)'},{opacity:1,transform:'none'}],{duration:760,easing:'cubic-bezier(.16,1,.3,1)'})
 enter.unobserve(target)
}))
all('#course h2,#plans h2,#program h2,.offers article,#talk span').forEach(el=>enter.observe(el))
function fan(){
 const r=$('.prints').getBoundingClientRect()
 if(!r.height||r.bottom<0||r.top>innerHeight)return
 $('.prints').style.setProperty('--fan',motion.matches?clamp((innerHeight-r.top)/(innerHeight*.53)):1)
}
addEventListener('scroll',fan,{passive:true})
new ResizeObserver(fan).observe($('.prints'))
