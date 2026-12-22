function ribbon(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false})
 if(!gl)return
 const prog=gl.createProgram()
 function attach(type,source){
  const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(prog,shader)
 }
 attach(gl.VERTEX_SHADER,`#version 300 es
 precision highp float;
 uniform float t,fold,scroll,amount;
 uniform vec2 mouse;
 out vec2 uv;
 out vec3 norm;
 vec3 surface(float u,float v){
  float k=u*6.28318;
  float a=k*1.14+t*.55+scroll*2.;
  float twist=k*1.38-t*.63+scroll*3.+mouse.x*.68;
  float width=.38+.1*cos(k*2.+t);
  float height=.41*sin(a-.93)+.105*cos(2.*k-t*.45)+.23*mouse.y*cos(k-3.);
  return vec3(2.62*(u-.5)+.095*v*cos(a),(.02+height*amount+v*width*cos(twist)+.075*v*v*sin(a))*fold,.42*v*sin(twist)+.12*sin(a));
 }
 void main(){
  int i=gl_VertexID/2;
  float u=float(i)/320.;
  float v=float(gl_VertexID%2)*2.-1.;
  vec3 p=surface(u,v);
  norm=normalize(cross(surface(u+.0005,v)-p,surface(u,v+.0005)-p));
  gl_Position=vec4(p.xy,-p.z,1.);
  uv=vec2(u,v);
 }`)
 attach(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv;
 in vec3 norm;
 uniform float t,warm,lines;
 out vec4 col;
 void main(){
  vec3 n=normalize(norm);
  float v=uv.y;float u=uv.x;
  float edge=smoothstep(.94,1.,abs(v));
  float a=sin(u*13.+t*.75+v*1.1+n.x*1.9);
  float gloss=pow(max(0.,a),12.);
  float light=pow(abs(n.y),3.);
  float f=(v*.5+.5)*lines;
  float rib=mix(.5,.5+.5*cos(f*6.283185),1.-smoothstep(.15,.55,fwidth(f)));
  vec3 base=mix(vec3(.015,.052,.27),vec3(.31,.018,.052),warm);
  vec3 core=mix(vec3(.06,.27,1.),vec3(1.,.24,.037),warm);
  vec3 highlight=mix(vec3(.53,.86,1.),vec3(1.,.77,.4),warm);
  vec3 c=mix(base,core,clamp(.24+.62*light+.21*v+.21*a,0.,1.));
  c=mix(c,highlight,.70*gloss+.22*edge);
  c*=.53+.47*rib;
  c+=highlight*(.46*edge+.24*gloss)*rib;
  col=vec4(c,1.);
 }`)
 gl.linkProgram(prog)
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST)
 const uniforms=Object.fromEntries(['t','fold','scroll','mouse','amount','warm','lines'].map(name=>[name,gl.getUniformLocation(prog,name)]))
 let hue=0
 return function(t,progress,scroll,mx,my,school,n,k,instant){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  hue=instant?+school:hue+(+school-hue)*.08
  gl.uniform2f(uniforms.mouse,mx*2-1,1-my*2)
  for(const [key,value] of Object.entries({t,fold:Math.max(.001,progress),scroll,amount:k,warm:hue,lines:n}))gl.uniform1f(uniforms[key],value)
  gl.drawArrays(gl.TRIANGLE_STRIP,0,642)
 }
}
