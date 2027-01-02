// Streptavidin, PDB 1STP chain A. C-alpha positions in principal axes, residues 13–133.
(()=>{
 const ca=[[-15.384,-0.37,-3.615],[-14.41,2.513,-5.914],[-16.082,5.222,-3.831],[-15.076,3.431,-0.625],[-11.419,2.895,-1.469],[-10.827,6.295,-3.081],[-9.499,8.82,-0.586],[-6.648,9.693,1.744],[-5.672,7.099,4.387],[-3.172,7.02,7.276],[-1.549,4.014,8.933],[-0.396,3.543,12.514],[2.982,5.174,11.687],[1.572,8.403,10.214],[2.227,7.412,6.593],[-0.099,8.855,3.947],[-1.679,6.778,1.195],[-3.606,8.717,-1.461],[-5.519,6.4,-3.811],[-8.033,6.385,-6.614],[-9.78,3.097,-7.419],[-10.518,2.832,-11.151],[-13.694,1.158,-12.429],[-11.516,-1.502,-14.041],[-9.876,-2.634,-10.774],[-6.866,-0.313,-11.079],[-5.279,1.538,-8.151],[-3.084,4.608,-8.734],[-1.917,7.312,-6.333],[0.837,8.466,-4.046],[2.54,7.148,-0.945],[4.572,9.034,1.646],[6.307,7.237,4.501],[6.778,8.665,7.974],[9.792,6.362,8.435],[12.725,4.753,6.672],[14.915,5.725,3.746],[12.254,7.951,2.228],[11.133,11.537,1.768],[8.206,13.201,0.033],[5.819,11.353,-2.285],[6.289,8.184,-4.301],[4.213,6.746,-7.127],[2.144,3.634,-6.394],[0.343,1.186,-8.661],[-1.981,-1.667,-7.645],[-5.089,-3.746,-8.361],[-8.26,-4.574,-6.382],[-11.241,-6.926,-6.629],[-13.718,-4.762,-8.561],[-16.65,-7.183,-7.995],[-16.433,-8.239,-4.356],[-18.696,-10.982,-2.981],[-22.056,-9.778,-1.645],[-21.869,-11.701,1.659],[-20.147,-8.764,3.424],[-16.543,-10.098,3.105],[-13.7,-7.574,2.584],[-12.358,-6.605,-0.854],[-8.918,-8.083,-1.697],[-6.344,-5.566,-2.956],[-2.615,-4.886,-3.278],[-0.171,-2.156,-4.32],[3.556,-1.552,-4.811],[5.898,1.379,-4.321],[9.468,1.381,-5.725],[11.333,3.673,-3.297],[12.686,6.089,-5.855],[11.543,9.667,-6.554],[13.332,12.899,-7.556],[14.792,13.391,-4.078],[16.143,9.896,-3.489],[16.516,6.232,-4.227],[16.492,3.618,-1.458],[16.893,0.774,-3.992],[13.975,-1.148,-2.473],[10.299,-1.953,-3.1],[7.351,-2.603,-0.79],[4.22,-4.586,-1.578],[1.086,-4.353,0.555],[-1.429,-7.196,0.395],[-4.69,-6.84,2.333],[-8.426,-6.275,2.21],[-10.714,-3.264,2.412],[-13.458,-3.365,5.064],[-16.303,-0.894,4.656],[-18.672,0.566,7.211],[-18.856,3.101,10.007],[-15.111,2.942,10.535],[-13.731,1.766,7.176],[-10.305,0.134,7.352],[-7.631,-1.371,5.114],[-5.817,-4.27,6.842],[-2.555,-5.275,5.192],[0.649,-7.268,5.433],[3.698,-6.049,3.499],[7.018,-7.269,2.173],[9.936,-4.811,1.779],[12.716,-6.028,-0.49],[16.113,-4.372,-0.825],[18.32,-4.956,-3.896],[21.218,-6.928,-2.354],[24.321,-8.844,-3.468],[23.869,-12.637,-3.662],[25.82,-13.125,-0.448],[23.214,-11.055,1.407],[19.971,-12.203,-0.245],[19.089,-14.221,2.868],[18.41,-10.908,4.602],[16.863,-8.874,1.799],[13.221,-8.845,2.97],[11.311,-7.392,5.912],[7.729,-8.293,6.885],[5.143,-6.288,8.848],[1.5,-5.17,8.837],[-0.147,-1.748,8.527],[-3.737,-0.689,9.263],[-5.14,2.314,7.369],[-8.123,4.44,8.347],[-9.554,7.661,6.941],[-8.579,8.703,10.45]];
 const sheets=[[19,23],[28,33],[38,44],[54,60],[71,80],[85,97],[103,112],[123,131]];
 const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl',{alpha:true,antialias:true});
 if(!gl)return;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s);
 const sub=(a,b)=>add(a,mul(b,-1)),unit=a=>mul(a,1/Math.hypot(...a));
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
 const mix=(a,b,t)=>add(mul(a,1-t),mul(b,t));
 const points=ca.map((p,i)=>i&&i<ca.length-1?mix(p,mix(ca[i-1],ca[i+1],.5),.46):p);
 function curve(t){
  t=Math.max(0,Math.min(points.length-1.0001,t));
  const i=Math.floor(t),u=t-i,a=points[i],b=points[i+1];
  const m=sub(b,points[i-1]||a),n=sub(points[i+2]||b,a);
  return add(mix(a,b,u*u*(3-2*u)),add(mul(m,.5*u*(1-u)**2),mul(n,.5*u*u*(u-1))));
 }
 const mesh=[];
 let last,side=[0,1,0];
 for(let j=0;j<=(ca.length-1)*9;j++){
  const t=j/9,p=curve(t),r=t+13,T=unit(sub(curve(t+.01),curve(t-.01)));
  const sheet=sheets.find(([a,b])=>r>=a-.5&&r<=b+.5);
  let w=.32,h=.32;
  if(sheet){
   const [a,b]=sheet,d=b+.5-r;
   const i=Math.min(b-1,Math.max(a+1,Math.round(r)))-13;
   let aim=unit(sub(ca[i],mix(ca[i-1],ca[i+1],.5)));
   if(Math.hypot(...sub(aim,side))>1.414)aim=mul(aim,-1);
   side=mix(side,aim,.19);
   w=.32+Math.min(1,(r-a+.5)*1.8)*(d<1.35?1.94*d/1.35:1.08);
   h=.21;
  }
  const N=unit(cross(T,side));side=unit(cross(N,T));
  const ring=[];
  for(let k=0;k<14;k++){
   const a=k*Math.PI/7,c=Math.cos(a),s=Math.sin(a);
   const v=add(p,add(mul(side,w*c),mul(N,h*s)));
   const n=unit(add(mul(side,c/w),mul(N,s/h)));
   ring.push([...v,...n,t/120]);
  }
  if(last)for(let k=0;k<14;k++){
   const l=(k+1)%14;
   mesh.push(...last[k],...ring[k],...ring[l],...last[k],...ring[l],...last[l]);
  }
  last=ring;
 }
 const program=gl.createProgram();
 function shader(type,src){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(program,sh);
 }
 shader(gl.VERTEX_SHADER,`attribute vec3 pos,normal;
 attribute float t;uniform vec3 angle;varying vec3 n,p;varying float u;
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 vec3 turn(vec3 v){v.yz=rot(angle.x)*v.yz;v.xz=rot(angle.y)*v.xz;v.xy=rot(angle.z)*v.xy;return v;}
 void main(){p=turn(pos);n=turn(normal);u=t;gl_Position=vec4(p.x/29.,p.y/24.,-p.z/40.,1.);}`);
 shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 n,p;varying float u;
 void main(){
 vec3 N=normalize(n),L=normalize(vec3(-.45,.8,.62));
 float lambert=max(0.,dot(N,L)),rim=pow(1.-abs(N.z),2.);
 vec3 base=mix(vec3(.27,.68,1.),vec3(.90,1.,.99),smoothstep(.05,.56,u));
 base=mix(base,vec3(.765,1.,.16),smoothstep(.56,.75,u));
 vec3 color=base*(.48+.63*lambert)+vec3(.03,.06,.15)+.24*rim+.44*pow(max(0.,dot(N,normalize(L+vec3(0,0,1)))),25.);
 gl_FragColor=vec4(color*(.9+.013*p.z),1.);}`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh),gl.STATIC_DRAW);
 for(const [name,count,offset] of [['pos',3,0],['normal',3,12],['t',1,24]]){
  const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,count,gl.FLOAT,false,28,offset);
 }
 const angle=gl.getUniformLocation(program,'angle'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let x=.65,y=.25,dx=0,dy=0,drag=null,frame=0;
 function draw(){
  frame=0;gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform3f(angle,x+(reduce.matches?0:dx),y+(reduce.matches?0:dy+Math.min(scrollY/innerHeight,1)*.6),.42);
  gl.drawArrays(gl.TRIANGLES,0,mesh.length/7);
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 draw();canvas.parentElement.classList.add('ready');
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,x,y];dx=dy=0};
 canvas.onpointermove=e=>{
  if(drag){x=drag[2]+(e.clientY-drag[1])*.009;y=drag[3]-(e.clientX-drag[0])*.009}
  else{dx=(e.offsetY/canvas.clientHeight-.5)*.34;dy=(e.offsetX/canvas.clientWidth-.5)*-.4}
  queue();
 };
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onpointerleave=()=>{dx=dy=0;queue()};
 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
  e.preventDefault();
  if(e.key==='Home'){x=.65;y=.25}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')y+=e.key==='ArrowLeft'?.18:-.18;
  else x+=e.key==='ArrowUp'?-.18:.18;
  queue();
 };
 reduce.addEventListener('change',queue);
 addEventListener('scroll',()=>{if(scrollY<innerHeight*1.2&&!reduce.matches)queue()},{passive:true});
})();
