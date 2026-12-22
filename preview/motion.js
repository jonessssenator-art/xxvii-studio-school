const $=s=>document.querySelector(s),c=$('canvas'),g=c.getContext('2d'),mobile=matchMedia('(max-width:700px)'),slow=matchMedia('(prefers-reduced-motion:reduce)'),buttons=document.querySelectorAll('button')
let w,h,x=.6,y=.6,px=x,py=y,mode=0,last=-100,phase=0,dirty=true
new ResizeObserver(()=>{w=c.clientWidth;h=c.clientHeight;let d=Math.min(devicePixelRatio,1.5);c.width=w*d;c.height=h*d;g.scale(d,d);dirty=true}).observe(c)
$('main').onpointermove=e=>{if(!slow.matches){x=e.clientX/w;y=e.clientY/h}}
buttons.forEach((b,i)=>b.onclick=()=>{mode=i;dirty=true;buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));$('#work').hidden=!!i;$('#course').hidden=!i;$('.bottom p').innerHTML=i?'Учитесь создавать сайты с ИИ<br>и понимать код, который он пишет.':'Проектируем и разрабатываем сайты<br>и веб-приложения для бизнеса.';$('.bottom a').href=i?'#course':'#work';$('.bottom a').textContent=i?'Программа обучения':'Смотреть проект'})
function draw(t){requestAnimationFrame(draw);if(!w||scrollY>h||t-last<40||slow.matches&&!dirty)return;dirty=false;last=t;px+=(x-px)*.08;py+=(y-py)*.08;phase=slow.matches?0:t*.00032
g.fillStyle=mode?'#260914':'#070910';g.fillRect(0,0,w,h)
for(let j=0;j<125;j++){let v=j/125;g.beginPath();for(let i=-1;i<=100;i++){let u=i/100,a=.42+.18*Math.sin(u*6+phase*.6+v*2)+.18*Math.cos(4*u-2.8*v+phase)+.27*(v-.5)+.095*Math.sin(10*u+v*3+phase)+.15*(py-.5)*Math.exp(-20*(u-px)**2);g.lineTo(u*w,(a+.08)*h)}
g.lineWidth=.85;g.strokeStyle='hsla('+(mode?8+v*20:235-v*25)+',100%,'+(42+v*23)+'%,'+(.22+.58*v)+')';g.stroke()}
g.font='12px monospace';for(let j=0;j<16;j++){let u=(j*.618+phase*.02)%1;g.fillStyle=mode?'#ff9b63':'#739fff';g.fillText(['{ }','</>','=>','[ ]'][j%4],u*w,h*(.56+.18*Math.sin(u*6+phase*.6+2)+.18*Math.cos(4*u-2.8+phase)+.095*Math.sin(10*u+3+phase)+.09))}}
requestAnimationFrame(draw)
