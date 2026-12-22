// Closed paths share the same mesh so the object can unwind without a scene cut.
function orbit(canvas,lab){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)return
 const prog=gl.createProgram()
 function attach(type,source){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(prog,shader)
 }
 const steps=512,sides=48
 const faces=new Uint16Array(steps*sides*6)
 for(let i=0,k=0;i<steps;i++)for(let j=0;j<sides;j++){
  const a=i*(sides+1)+j,b=a+sides+1
  faces.set([a,b,a+1,b,b+1,a+1],k);k+=6
 }
 attach(gl.VERTEX_SHADER,`#version 300 es
 precision highp float;
 uniform float t,warm,opening,travel,amp;
 uniform vec2 mouse,scale,center;
 out vec3 N,P;
 out vec2 uv;
 const float tau=6.2831853;
 mat2 rot(float v){return mat2(cos(v),sin(v),-sin(v),cos(v));}
 vec2 dir(float a){return vec2(cos(a),sin(a));}
 vec3 path(float u){
  float bob=.024*sin(6.*u-t*1.6);
  vec3 knot=vec3(dir(2.*u)*(.56+.249*cos(3.*u)+bob),.335*sin(3.*u));
  float coil=9.*u+t*.88;
  vec3 spiral=vec3(dir(u)*(.685+.217*amp*cos(coil)),.25*amp*sin(coil));
  vec3 ring=vec3(.76*dir(u),0.);
  return mix(mix(knot,spiral,warm),ring,travel);
 }
 void main(){
  uv=vec2(float(gl_VertexID/49)/512.,float(gl_VertexID%49)/48.);
  float u=uv.x*tau,v=uv.y*tau;
  vec3 p=path(u);
  vec3 tangent=normalize(path(u+.002)-path(u-.002));
  vec3 across=normalize(cross(tangent,vec3(.0001,0.,1.)));
  vec3 up=cross(across,tangent);
  vec3 n=across*cos(v)+up*sin(v);
  float thick=mix(.199,.119,warm);
  p+=n*mix(thick*(1.+.105*cos(3.*u-t*1.4)),.078,travel);
  float az=t*.43+.13*sin(t*.71)-.22+mouse.x*.4-1.6*(1.-opening)+travel*2.;
  float ax=(.22+.23*sin(t*.9)+mouse.y*.84+1.3*(1.-opening))*(1.-travel);
  float ay=(.27*cos(t*.81)+mouse.x*.92)*(1.-travel);
  p.xz=rot(ay)*p.xz;n.xz=rot(ay)*n.xz;
  p.yz=rot(ax)*p.yz;n.yz=rot(ax)*n.yz;
  p.xy=rot(az)*p.xy;n.xy=rot(az)*n.xy;
  P=p;N=n;
  float lens=1.-.145*p.z;
  gl_Position=vec4(center*lens+p.xy*scale,-p.z*.65,lens);
 }`)
 attach(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec3 N,P;
 in vec2 uv;
 uniform float warm,t,lines;
 out vec4 col;
 float band(float a,float w){return exp(-a*a/(w*w));}
 void main(){
  vec3 n=normalize(N),eye=normalize(vec3(0.,0.,6.9)-P);
  vec3 r=reflect(-eye,n);
  float f=pow(1.-clamp(dot(n,eye),0.,1.),3.);
  float groove=uv.x*lines*2.;
  float aa=1.-smoothstep(.17,.58,fwidth(groove));
  float rib=.5+.5*cos(groove*6.283185);
  float stripe=sin(uv.y*6.283185+uv.x*18.84956+t*.5);
  vec3 ink=mix(vec3(.013,.029,.142),vec3(.196,.018,.047),warm);
  vec3 blue=mix(vec3(.028,.231,1.),vec3(1.,.254,.025),warm);
  vec3 sky=mix(vec3(.34,.79,1.),vec3(1.,.72,.24),warm);
  float key=clamp(dot(n,normalize(vec3(-.6,.84,.42)))*.52+.48,0.,1.);
  vec3 c=mix(ink,blue,.075+.74*key);
  c*=.35+.65*smoothstep(-.7,.1,r.y+.42*r.x);
  c+=blue*.44*band(r.y+.48*r.x-.24,.34);
  c+=sky*(.62*band(r.y+.48*r.x-.39,.115)+.65*band(r.x-.78,.105));
  c+=vec3(.93,.97,1.)*(.92*band(r.y+.48*r.x-.42,.033)+.52*band(r.x+.7+r.y*.45,.052));
  c+=sky*band(r.y+.74,.083)*.62;
  c=mix(c,sky,f*.74);
  c*=1.-aa*(.31*pow(rib,7.)+.06*rib);
  c+=sky*aa*.09*pow(1.-rib,6.);
  float detail=band(stripe,.025);
  c+=detail*mix(vec3(.28,.65,.95),vec3(1.,.32,.07),warm);
  col=vec4(c,1.);
 }`)
 gl.linkProgram(prog)
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST)
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,faces,gl.STATIC_DRAW)
 const loc=Object.fromEntries('t warm opening travel amp mouse scale center lines'.split(' ').map(k=>[k,gl.getUniformLocation(prog,k)]))
 let hue
 return (t,opening,s,mx,my,school,lines,amp,instant)=>{
  const w=canvas.width,h=canvas.height,portrait=w/h<1.04
  hue=instant||hue===undefined?+school:hue+(+school-hue)*.066
  if(instant)s=0
  const p=Math.min(1,s*1.65),travel=p*p*(3-2*p)
  const radius=lab?Math.min(w,h)*.45:portrait?Math.min(w*.405,h*.205):Math.min(w*.258,h*.401)
  const size=radius*(.18+.82*opening)*(1+travel*1.36)
  const x=lab?0:portrait?.075:.435,y=lab?0:portrait?.405:.063
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform2f(loc.scale,2*size/w,2*size/h)
  gl.uniform2f(loc.center,x*(1-travel)+travel*(canvas.goalX||0),y*(1-travel)+travel*(canvas.goalY||0))
  gl.uniform2f(loc.mouse,2*mx-1,1-2*my)
  for(const [key,val] of Object.entries({warm:hue,t,opening,travel,lines:school?lines:149,amp}))gl.uniform1f(loc[key],val)
  gl.drawElements(gl.TRIANGLES,faces.length,gl.UNSIGNED_SHORT,0)
 }
}

// Draw a depth-sorted projection when a WebGL context is unavailable.
function flatOrbit({w,h,g},lab,time,school,x,y,amp,lines){
 const vertical=w/h<1.04
 const r=lab?.44*Math.min(w,h):vertical?Math.min(.4*w,.21*h):Math.min(.25*w,.4*h)
 const cx=w*(lab?.5:vertical?.54:.72),cy=h*(lab?.5:vertical?.3:.47)
 const tilt=(y-.5)*1.3+.38,az=time*.45+(x-.5)*1.2
 const pts=[],count=school?480:320
 g.clearRect(0,0,w,h)
 for(let i=0;i<count;i++){
  const u=i/count*Math.PI*2,v=school?9*u+time*.88:3*u
  const rad=school?.685+.217*amp*Math.cos(v):.56+.25*Math.cos(v)
  const a=(school?u:2*u)+az
  const dx=rad*Math.cos(a),dy=rad*Math.sin(a),dz=(school?.25*amp:.335)*Math.sin(v)
  const z=dy*Math.sin(tilt)+dz*Math.cos(tilt),scale=r/(1-.15*z)
  pts.push([cx+dx*scale,cy+(dy*Math.cos(tilt)-dz*Math.sin(tilt))*scale,z,scale*(school?.119:.199),i])
 }
 pts.sort((a,b)=>a[2]-b[2])
 for(const [x,y,z,size,i] of pts){
  const light=50+18*z+6*Math.cos(4*Math.PI*i*lines/count)
  g.fillStyle='hsl('+(school?17:224)+',94%,'+light+'%)'
  g.beginPath();g.arc(x,y,size,0,Math.PI*2);g.fill()
 }
}
