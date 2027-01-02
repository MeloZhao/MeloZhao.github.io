// Streptavidin–Biotin Complex (PDB 1STP, chain A + BTN + pocket sidechains + real H-bonds).
// Shared principal-axis rigid frame for protein, ligand, sidechains, and H-bonds.
(()=>{
 const D={"ca":[[-15.384,-0.37,-3.615],[-14.41,2.513,-5.914],[-16.082,5.222,-3.831],[-15.076,3.431,-0.625],[-11.419,2.895,-1.469],[-10.827,6.295,-3.081],[-9.499,8.82,-0.586],[-6.648,9.693,1.744],[-5.672,7.099,4.387],[-3.172,7.02,7.276],[-1.549,4.014,8.933],[-0.396,3.543,12.514],[2.982,5.174,11.687],[1.572,8.403,10.214],[2.227,7.412,6.593],[-0.099,8.855,3.947],[-1.679,6.778,1.195],[-3.606,8.717,-1.461],[-5.519,6.4,-3.811],[-8.033,6.385,-6.614],[-9.78,3.097,-7.419],[-10.518,2.832,-11.151],[-13.694,1.158,-12.429],[-11.516,-1.502,-14.041],[-9.876,-2.634,-10.774],[-6.866,-0.313,-11.079],[-5.279,1.538,-8.151],[-3.084,4.608,-8.734],[-1.917,7.312,-6.333],[0.837,8.466,-4.046],[2.54,7.148,-0.945],[4.572,9.034,1.646],[6.307,7.237,4.501],[6.778,8.665,7.974],[9.792,6.362,8.435],[12.725,4.753,6.672],[14.915,5.725,3.746],[12.254,7.951,2.228],[11.133,11.537,1.768],[8.206,13.201,0.033],[5.819,11.353,-2.285],[6.289,8.184,-4.301],[4.213,6.746,-7.127],[2.144,3.634,-6.394],[0.343,1.186,-8.661],[-1.981,-1.667,-7.645],[-5.089,-3.746,-8.361],[-8.26,-4.574,-6.382],[-11.241,-6.926,-6.629],[-13.718,-4.762,-8.561],[-16.65,-7.183,-7.995],[-16.433,-8.239,-4.356],[-18.696,-10.982,-2.981],[-22.056,-9.778,-1.645],[-21.869,-11.701,1.659],[-20.147,-8.764,3.424],[-16.543,-10.098,3.105],[-13.7,-7.574,2.584],[-12.358,-6.605,-0.854],[-8.918,-8.083,-1.697],[-6.344,-5.566,-2.956],[-2.615,-4.886,-3.278],[-0.171,-2.156,-4.32],[3.556,-1.552,-4.811],[5.898,1.379,-4.321],[9.468,1.381,-5.725],[11.333,3.673,-3.297],[12.686,6.089,-5.855],[11.543,9.667,-6.554],[13.332,12.899,-7.556],[14.792,13.391,-4.078],[16.143,9.896,-3.489],[16.516,6.232,-4.227],[16.492,3.618,-1.458],[16.893,0.774,-3.992],[13.975,-1.148,-2.473],[10.299,-1.953,-3.1],[7.351,-2.603,-0.79],[4.22,-4.586,-1.578],[1.086,-4.353,0.555],[-1.429,-7.196,0.395],[-4.69,-6.84,2.333],[-8.426,-6.275,2.21],[-10.714,-3.264,2.412],[-13.458,-3.365,5.064],[-16.303,-0.894,4.656],[-18.672,0.566,7.211],[-18.856,3.101,10.007],[-15.111,2.942,10.535],[-13.731,1.766,7.176],[-10.305,0.134,7.352],[-7.631,-1.371,5.114],[-5.817,-4.27,6.842],[-2.555,-5.275,5.192],[0.649,-7.268,5.433],[3.698,-6.049,3.499],[7.018,-7.269,2.173],[9.936,-4.811,1.779],[12.716,-6.028,-0.49],[16.113,-4.372,-0.825],[18.32,-4.956,-3.896],[21.218,-6.928,-2.354],[24.321,-8.844,-3.468],[23.869,-12.637,-3.662],[25.82,-13.125,-0.448],[23.214,-11.055,1.407],[19.971,-12.203,-0.245],[19.089,-14.221,2.868],[18.41,-10.908,4.602],[16.863,-8.874,1.799],[13.221,-8.845,2.97],[11.311,-7.392,5.912],[7.729,-8.293,6.885],[5.143,-6.288,8.848],[1.5,-5.17,8.837],[-0.147,-1.748,8.527],[-3.737,-0.689,9.263],[-5.14,2.314,7.369],[-8.123,4.44,8.347],[-9.554,7.661,6.941],[-8.579,8.703,10.45]],"co":[[0.831,0.303,0.467],[0.806,0.426,0.411],[0.575,0.721,0.387],[0.39,0.558,0.733],[0.786,0.266,0.558],[-0.784,0.032,0.62],[0.745,-0.409,-0.527],[-0.803,0.096,0.588],[0.804,0.321,-0.5],[-0.814,-0.476,0.332],[0.137,0.96,0.244],[0.249,0.225,0.942],[0.833,0.552,0.024],[0.118,0.897,-0.426],[-0.866,-0.258,0.429],[0.789,0.018,-0.615],[-0.914,-0.006,0.406],[0.712,-0.092,-0.696],[-0.736,0.498,0.458],[0.761,-0.444,-0.473],[-0.889,0.458,0.012],[-0.027,-0.781,0.624],[-0.612,-0.769,0.185],[0.657,-0.653,-0.376],[0.687,-0.579,0.44],[-0.801,0.515,0.305],[0.765,-0.474,-0.436],[-0.825,0.126,0.55],[0.789,-0.139,-0.599],[-0.82,-0.159,0.55],[0.787,0.241,-0.567],[-0.783,-0.092,0.615],[0.629,0.752,-0.197],[0.433,0.469,0.77],[-0.397,-0.07,-0.915],[-0.027,0.997,0.073],[0.007,-0.325,-0.946],[0.15,0.331,0.932],[0.21,-0.278,-0.937],[-0.129,-0.83,0.542],[0.682,0.334,-0.65],[-0.894,-0.023,0.447],[0.735,-0.611,0.293],[-0.504,0.652,-0.566],[0.641,-0.494,0.588],[-0.276,0.431,-0.859],[0.437,-0.239,0.867],[-0.161,0.108,-0.981],[-0.486,0.414,0.77],[-0.761,0.6,-0.249],[-0.074,-0.991,-0.112],[-0.879,0.307,-0.364],[0.298,0.843,0.448],[-0.636,0.549,0.543],[0.057,-0.375,0.925],[0.339,0.176,0.924],[-0.508,0.645,-0.572],[-0.195,-0.855,-0.48],[0.576,0.663,0.478],[-0.48,0.352,-0.803],[0.328,-0.541,0.775],[-0.517,0.378,-0.768],[0.327,-0.593,0.736],[-0.485,0.689,-0.539],[0.389,-0.612,0.689],[-0.339,0.866,-0.367],[0.894,0.192,0.405],[-0.851,-0.207,-0.483],[0.936,-0.352,-0.024],[0.899,0.338,-0.28],[0.907,0.261,0.329],[-0.853,-0.127,-0.506],[0.982,-0.05,0.183],[0.367,-0.707,0.604],[0.514,-0.775,0.367],[-0.262,0.87,-0.418],[0.343,-0.807,0.481],[-0.352,0.535,-0.768],[0.36,-0.501,0.787],[-0.432,0.269,-0.861],[0.29,-0.265,0.92],[-0.212,-0.319,-0.924],[0.332,0.417,0.846],[-0.536,-0.76,-0.368],[0.373,0.771,0.517],[-0.003,-0.738,0.675],[0.507,0.755,-0.416],[0.271,0.848,-0.455],[0.353,-0.899,0.259],[0.511,0.74,0.438],[-0.599,-0.523,-0.607],[0.729,0.503,0.465],[-0.388,-0.57,-0.725],[0.205,0.151,0.967],[-0.424,0.146,-0.894],[0.31,-0.463,0.83],[-0.297,0.419,-0.858],[0.532,-0.528,0.662],[-0.238,0.744,-0.624],[0.127,-0.987,0.095],[0.352,0.723,0.594],[-0.291,-0.221,-0.931],[-0.674,-0.108,0.731],[-0.655,-0.559,0.508],[-0.075,-0.576,0.814],[-0.627,0.544,0.557],[-0.975,0.203,0.094],[-0.894,-0.214,0.394],[0.019,0.901,0.433],[-0.242,0.917,-0.316],[0.0,-0.803,0.596],[-0.444,0.047,-0.895],[0.494,0.09,0.865],[-0.322,-0.492,-0.808],[0.448,0.451,0.772],[-0.447,-0.668,-0.594],[0.595,0.689,0.415],[-0.695,-0.718,-0.032],[0.862,0.456,-0.221],[0.178,0.971,-0.158],[-0.903,-0.105,-0.416]],"btn":[["C",13.312,2.165,2.637],["O",13.746,1.257,1.915],["O",13.832,2.259,3.846],["C",11.963,2.78,2.521],["C",10.943,2.102,3.501],["C",9.621,2.755,3.505],["C",8.802,2.554,4.779],["C",8.124,1.29,5.123],["S",7.118,0.385,3.877],["C",6.414,-0.606,5.247],["C",6.122,0.382,6.372],["N",4.849,1.077,6.195],["C",4.994,2.397,6.031],["O",4.113,3.264,5.848],["N",6.311,2.697,6.094],["C",7.144,1.513,6.299]],"btnBonds":[[0,1,2],[0,2,1],[0,3,1],[3,4,1],[4,5,1],[5,6,1],[6,7,1],[7,8,1],[7,15,1],[8,9,1],[9,10,1],[10,11,1],[10,15,1],[11,12,1],[12,13,2],[12,14,1],[14,15,1]],"sc":[["C",2.54,7.148,-0.945],["C",2.925,5.654,-0.945],["C",2.768,5.002,0.419],["C",3.757,5.084,1.404],["C",1.599,4.298,0.712],["C",3.608,4.507,2.65],["C",1.425,3.691,1.952],["C",2.44,3.788,2.912],["O",2.198,3.165,4.115],["C",-0.147,-1.748,8.527],["C",0.367,-0.797,7.458],["C",1.83,-0.516,7.411],["O",2.555,-0.796,8.385],["O",2.296,-0.019,6.37],["C",-1.549,4.014,8.933],["C",-0.696,3.039,8.161],["C",0.77,3.4,8.039],["O",1.261,4.33,8.722],["N",1.491,2.696,7.174],["C",2.227,7.412,6.593],["C",2.825,6.112,6.113],["O",4.098,5.893,6.725],["C",6.307,7.237,4.501],["C",7.419,6.218,4.169],["O",7.576,5.343,5.279],["C",13.975,-1.148,-2.473],["C",14.071,-0.945,-0.954],["O",13.66,0.338,-0.609],["C",11.333,3.673,-3.297],["C",11.697,3.279,-1.872],["C",10.581,2.632,-1.121],["C",10.406,1.291,-0.918],["C",9.474,3.291,-0.477],["N",9.256,1.083,-0.182],["C",8.667,2.28,0.097],["C",9.104,4.624,-0.333],["C",7.513,2.56,0.816],["C",7.95,4.908,0.374],["C",7.185,3.902,0.954],["C",1.086,-4.353,0.555],["C",0.482,-3.018,0.958],["C",1.261,-2.078,1.796],["C",1.202,-1.93,3.178],["C",2.226,-1.107,1.343],["N",2.06,-0.942,3.576],["C",2.709,-0.433,2.478],["C",2.743,-0.81,0.091],["C",3.667,0.559,2.393],["C",3.712,0.182,0.007],["C",4.162,0.858,1.138],["C",3.698,-6.049,3.499],["C",3.836,-4.521,3.597],["C",4.224,-3.971,4.923],["C",3.42,-3.343,5.839],["C",5.55,-3.955,5.5],["N",4.141,-2.971,6.939],["C",5.448,-3.335,6.759],["C",6.788,-4.429,5.069],["C",6.554,-3.178,7.594],["C",7.886,-4.273,5.897],["C",7.775,-3.659,7.136]],"scBonds":[[0,1],[1,2],[2,3],[2,4],[3,5],[4,6],[5,7],[6,7],[7,8],[9,10],[10,11],[11,12],[11,13],[14,15],[15,16],[16,17],[16,18],[19,20],[20,21],[22,23],[23,24],[25,26],[26,27],[28,29],[29,30],[30,31],[30,32],[31,33],[32,34],[32,35],[33,34],[34,36],[35,37],[36,38],[37,38],[39,40],[40,41],[41,42],[41,43],[42,44],[43,45],[43,46],[44,45],[45,47],[46,48],[47,49],[48,49],[50,51],[51,52],[52,53],[52,54],[53,55],[54,56],[54,57],[55,56],[56,58],[57,59],[58,60],[59,60]],"hb":[[13,8],[1,27],[13,21],[11,13],[13,18],[14,24]]};
 const sheets=[[19,23],[28,33],[38,44],[54,60],[71,80],[85,97],[103,112],[123,131]];
 const helices=[[13,18],[115,121]];
 const canvas=document.querySelector('figure canvas');
 if(!canvas)return;
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
 if(!gl)return;

 const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
 const mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const len=a=>Math.hypot(a[0],a[1],a[2])||1e-6;
 const unit=a=>mul(a,1/len(a));
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];

 const ca=D.ca,co=D.co;
 const smooth=ca.map((p,i)=>{
  if(i===0||i===ca.length-1)return p;
  const r=i+13;
  const inSheet=sheets.some(([a,b])=>r>=a&&r<=b);
  const w=inSheet?0.52:0.30;
  return mix(p,mix(ca[i-1],ca[i+1],0.5),w);
 });

 function curve(t){
  t=Math.max(0,Math.min(smooth.length-1.0001,t));
  const i=Math.floor(t),u=t-i;
  const p0=smooth[Math.max(0,i-1)],p1=smooth[i],p2=smooth[i+1],p3=smooth[Math.min(smooth.length-1,i+2)];
  const u2=u*u,u3=u2*u;
  return [0,1,2].map(k=>0.5*((2*p1[k])+(-p0[k]+p2[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*u3));
 }

 // All heavy atom centers for fast proximity Ambient Occlusion (gives crevice depth inside pocket!)
 const occPts=[];
 for(let i=0;i<ca.length;i++)occPts.push(ca[i]);
 for(const a of D.sc)occPts.push([a[1],a[2],a[3]]);
 for(const a of D.btn)occPts.push([a[1],a[2],a[3]]);

 function calcAO(p,n,selfDist){
  let occ=0;
  for(let i=0;i<occPts.length;i+=2){
   const q=occPts[i];
   const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2];
   const d2=dx*dx+dy*dy+dz*dz;
   if(d2<selfDist*selfDist||d2>49)continue;
   const d=Math.sqrt(d2);
   const nd=(dx*n[0]+dy*n[1]+dz*n[2])/d;
   if(nd>0.08)occ+=nd*(1-d/7)*0.11;
  }
  return Math.max(0.42,1-Math.min(0.58,occ));
 }

 // Vertex layout: pos(3), normal(3), color(3), mat(2: specular, ao) -> 11 floats
 const verts=[];
 function pushV(p,n,c,spec,ao){
  verts.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],spec,ao);
 }
 function pushTri(p0,n0,p1,n1,p2,n2,c,spec,ao0,ao1,ao2){
  pushV(p0,n0,c,spec,ao0);pushV(p1,n1,c,spec,ao1);pushV(p2,n2,c,spec,ao2);
 }

 // Protein color gradient: deep cerulean -> crisp glacier cyan -> subtle #C3FF29 accent at C-terminal strands
 function protColor(u,kind){
  if(kind===2)return [0.36,0.78,0.98]; // helix: cool ice-blue
  const c1=[0.24,0.62,0.98],c2=[0.80,0.95,1.0],c3=[0.765,1.0,0.161];
  if(u<0.62){const f=Math.max(0,Math.min(1,(u-0.06)/0.56));return mix(c1,c2,f*f*(3-2*f));}
  const f=Math.max(0,Math.min(1,(u-0.62)/0.30));
  return mix(c2,c3,f*f*(3-2*f));
 }

 // 1. Protein Cartoon (Helices + Untwisted Beveled Beta-Sheet Arrows + Smooth Loops)
 const SUB=10,SEGS=16;
 let prevRing=null,prevSide=[0,1,0];
 for(let j=0;j<=(ca.length-1)*SUB;j++){
  const t=j/SUB,p=curve(t),r=t+13;
  const T=unit(sub(curve(t+0.015),curve(t-0.015)));
  const sheet=sheets.find(([a,b])=>r>=a-0.35&&r<=b+0.35);
  const helix=helices.find(([a,b])=>r>=a-0.35&&r<=b+0.35);
  const kind=sheet?1:helix?2:0;

  // Parallel transport + peptide-plane C->O alignment (eliminates ribbon twist!)
  let side=sub(prevSide,mul(T,dot(prevSide,T)));
  side=len(side)>1e-4?unit(side):unit(cross(T,[0,1,0]));
  if(sheet||helix){
   const idx=Math.max(0,Math.min(co.length-1,Math.round(t)));
   let aim=co[idx];
   aim=sub(aim,mul(T,dot(aim,T)));
   if(len(aim)>1e-4){
    aim=unit(aim);
    if(dot(aim,side)<0)aim=mul(aim,-1);
    side=unit(mix(side,aim,sheet?0.28:0.22));
   }
  }
  const N=unit(cross(T,side));
  side=unit(cross(N,T));
  prevSide=side;

  let w=0.29,h=0.29,bevel=0;
  if(sheet){
   const [a,b]=sheet;
   const dEnd=b+0.35-r,dStart=r-(a-0.35);
   const rampIn=Math.min(1,dStart*2.2);
   if(dEnd<1.25){
    // Sharp crisp beta-arrow head tapering cleanly to tip
    const f=Math.max(0.08,dEnd/1.25);
    w=0.29+rampIn*(1.88*f);
   }else{
    w=0.29+rampIn*1.04;
   }
   h=0.19;
   bevel=1;
  }else if(helix){
   const [a,b]=helix;
   const ramp=Math.min(1,(r-(a-0.35))*2.0,(b+0.35-r)*2.0);
   w=0.29+Math.max(0,ramp)*0.86;
   h=0.21;
   bevel=0.65;
  }

  const col=protColor(t/(ca.length-1),kind);
  const ring=[];
  for(let k=0;k<SEGS;k++){
   const ang=k*Math.PI*2/SEGS;
   const cs=Math.cos(ang),sn=Math.sin(ang);
   // Superellipse cross-section: flat crisp beveled ribbon for sheets/helices, round tube for loops
   const exp=bevel>0?(1-0.42*bevel):1;
   const sx=Math.sign(cs)*Math.pow(Math.abs(cs),exp);
   const sy=Math.sign(sn)*Math.pow(Math.abs(sn),exp);
   const vp=add(p,add(mul(side,w*sx),mul(N,h*sy)));
   const nx=Math.sign(cs)*Math.pow(Math.abs(cs),2-exp)/w;
   const ny=Math.sign(sn)*Math.pow(Math.abs(sn),2-exp)/h;
   const vn=unit(add(mul(side,nx),mul(N,ny)));
   const ao=calcAO(vp,vn,2.4);
   ring.push({p:vp,n:vn,c:col,ao});
  }
  if(prevRing){
   for(let k=0;k<SEGS;k++){
    const l=(k+1)%SEGS;
    const a=prevRing[k],b=ring[k],c=ring[l],d=prevRing[l];
    pushTri(a.p,a.n,b.p,b.n,c.p,c.n,col,0.38,a.ao,b.ao,c.ao);
    pushTri(a.p,a.n,c.p,c.n,d.p,d.n,col,0.38,a.ao,c.ao,d.ao);
   }
  }
  prevRing=ring;
 }

 // Helper: add smooth 3D cylinder (stick) between p0 and p1
 function addCylinder(p0,p1,rad,col,spec,segs=10,aoBoost=1){
  const axis=sub(p1,p0),L=len(axis);
  if(L<1e-4)return;
  const T=mul(axis,1/L);
  const up=Math.abs(T[1])<0.9?[0,1,0]:[1,0,0];
  const U=unit(cross(T,up)),V=unit(cross(T,U));
  const mid=mix(p0,p1,0.5);
  const ao0=Math.min(1,calcAO(p0,U,1.6)*aoBoost);
  const ao1=Math.min(1,calcAO(p1,U,1.6)*aoBoost);
  const r0=[],r1=[];
  for(let k=0;k<segs;k++){
   const a=k*Math.PI*2/segs,cs=Math.cos(a),sn=Math.sin(a);
   const n=add(mul(U,cs),mul(V,sn));
   r0.push({p:add(p0,mul(n,rad)),n});
   r1.push({p:add(p1,mul(n,rad)),n});
  }
  for(let k=0;k<segs;k++){
   const l=(k+1)%segs;
   pushTri(r0[k].p,r0[k].n,r1[k].p,r1[k].n,r1[l].p,r1[l].n,col,spec,ao0,ao1,ao1);
   pushTri(r0[k].p,r0[k].n,r1[l].p,r1[l].n,r0[l].p,r0[l].n,col,spec,ao0,ao1,ao0);
  }
  // Endcap disks for clean dashed capsules
  if(segs<=8){
   const n0=mul(T,-1),n1=T;
   for(let k=0;k<segs;k++){
    const l=(k+1)%segs;
    pushTri(p0,n0,r0[l].p,n0,r0[k].p,n0,col,spec,ao0,ao0,ao0);
    pushTri(p1,n1,r1[k].p,n1,r1[l].p,n1,col,spec,ao1,ao1,ao1);
   }
  }
 }

 // Helper: compact stick-joint sphere (radius == stick radius, NOT space-filling!)
 function addJointSphere(center,rad,col,spec,stacks=6,slices=10,aoBoost=1){
  const ao=Math.min(1,calcAO(center,[0,0,1],1.6)*aoBoost);
  for(let i=0;i<stacks;i++){
   const t0=Math.PI*i/stacks,t1=Math.PI*(i+1)/stacks;
   const y0=Math.cos(t0),r0=Math.sin(t0),y1=Math.cos(t1),r1=Math.sin(t1);
   for(let j=0;j<slices;j++){
    const p0=2*Math.PI*j/slices,p1=2*Math.PI*(j+1)/slices;
    const n00=[r0*Math.cos(p0),y0,r0*Math.sin(p0)];
    const n10=[r1*Math.cos(p0),y1,r1*Math.sin(p0)];
    const n11=[r1*Math.cos(p1),y1,r1*Math.sin(p1)];
    const n01=[r0*Math.cos(p1),y0,r0*Math.sin(p1)];
    const v00=add(center,mul(n00,rad)),v10=add(center,mul(n10,rad));
    const v11=add(center,mul(n11,rad)),v01=add(center,mul(n01,rad));
    pushTri(v00,n00,v10,n10,v11,n11,col,spec,ao,ao,ao);
    pushTri(v00,n00,v11,n11,v01,n01,col,spec,ao,ao,ao);
   }
  }
 }

 // 2. Biotin (BTN) Ligand in Crisp Publication Stick Representation
 // Vivid warm coral-orange carbons (#ff7a45) contrast dramatically with Klein-blue/cyan protein!
 const btnCol=el=>el==='O'?[0.98,0.26,0.34]:el==='N'?[0.26,0.56,1.0]:el==='S'?[1.0,0.85,0.16]:[1.0,0.48,0.25];
 const btnPts=D.btn.map(a=>[a[1],a[2],a[3]]);
 const btnCenter=btnPts.reduce((acc,p)=>add(acc,mul(p,1/btnPts.length)),[0,0,0]);
 for(const [i,j,order] of D.btnBonds){
  const p0=btnPts[i],p1=btnPts[j],c0=btnCol(D.btn[i][0]),c1=btnCol(D.btn[j][0]);
  const mid=mix(p0,p1,0.5);
  if(order===2){
   const axis=unit(sub(p1,p0));
   const perp=unit(cross(axis,sub(p0,btnCenter)));
   const off=mul(perp,0.15);
   addCylinder(add(p0,off),add(mid,off),0.135,c0,0.82,10,1.45);
   addCylinder(add(mid,off),add(p1,off),0.135,c1,0.82,10,1.45);
   addCylinder(sub(p0,off),sub(mid,off),0.135,c0,0.82,10,1.45);
   addCylinder(sub(mid,off),sub(p1,off),0.135,c1,0.82,10,1.45);
  }else{
   addCylinder(p0,mid,0.255,c0,0.82,12,1.45);
   addCylinder(mid,p1,0.255,c1,0.82,12,1.45);
  }
 }
 for(let i=0;i<D.btn.length;i++){
  const el=D.btn[i][0];
  const r=el==='C'?0.26:el==='S'?0.32:0.29;
  addJointSphere(btnPts[i],r,btnCol(el),0.86,6,10,1.48);
 }

 // 3. Key Binding-Pocket Sidechains (slim frosted-silver sticks with heteroatom tips)
 const scCol=el=>el==='O'?[0.95,0.34,0.40]:el==='N'?[0.36,0.62,1.0]:[0.74,0.86,0.99];
 const scPts=D.sc.map(a=>[a[1],a[2],a[3]]);
 for(const [i,j] of D.scBonds){
  const p0=scPts[i],p1=scPts[j],mid=mix(p0,p1,0.5);
  addCylinder(p0,mid,0.125,scCol(D.sc[i][0]),0.48,8,1.18);
  addCylinder(mid,p1,0.125,scCol(D.sc[j][0]),0.48,8,1.18);
 }
 for(let i=0;i<D.sc.length;i++){
  const el=D.sc[i][0];
  addJointSphere(scPts[i],el==='C'?0.13:0.165,scCol(el),0.50,5,8,1.20);
 }

 // 4. Real Hydrogen Bond Dashed Cylinders (#C3FF29 fluorescent lime-yellow)
 const hbCol=[0.765,1.0,0.161];
 for(const [bi,si] of D.hb){
  const a=btnPts[bi],b=scPts[si];
  const total=len(sub(b,a));
  const segs=Math.max(4,Math.round(total/0.55));
  for(let k=0;k<segs;k++){
   const t0=(k+0.16)/segs,t1=(k+0.70)/segs;
   addCylinder(mix(a,b,t0),mix(a,b,t1),0.088,hbCol,0.98,6,1.65);
  }
 }

 // Compile Studio PBR-inspired WebGL Shader
 const prog=gl.createProgram();
 function sh(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(prog,s);
 }
 sh(gl.VERTEX_SHADER,`
  attribute vec3 pos,normal,col;
  attribute vec2 mat;
  uniform vec3 angle;
  uniform float zoom;
  uniform float aspect;
  varying vec3 vN,vP,vCol;
  varying vec2 vMat;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  vec3 turn(vec3 v){v.yz=rot(angle.x)*v.yz;v.xz=rot(angle.y)*v.xz;v.xy=rot(angle.z)*v.xy;return v;}
  void main(){
   vec3 p=turn(pos);
   vec3 n=turn(normal);
   vP=p;vN=n;vCol=col;vMat=mat;
   float fov=74.0;
   float zCam=fov-p.z*zoom;
   float scale=zoom*2.65/max(10.0,zCam);
   gl_Position=vec4(p.x*scale/aspect,p.y*scale,-p.z/55.0,1.0);
  }`);
 sh(gl.FRAGMENT_SHADER,`
  precision mediump float;
  varying vec3 vN,vP,vCol;
  varying vec2 vMat;
  void main(){
   vec3 N=normalize(vN);
   vec3 V=vec3(0.0,0.0,1.0);
   vec3 L1=normalize(vec3(-0.42,0.72,0.68));
   vec3 L2=normalize(vec3(0.65,-0.35,0.45));
   float d1=max(0.0,dot(N,L1));
   float d2=max(0.0,dot(N,L2));
   float hemi=0.5+0.5*N.y;
   float rim=pow(1.0-abs(dot(N,V)),2.4);
   float spec=pow(max(0.0,dot(N,normalize(L1+V))),mix(18.0,42.0,vMat.x))*vMat.x*0.58;
   float ao=vMat.y;
   vec3 amb=mix(vec3(0.08,0.16,0.34),vec3(0.32,0.48,0.72),hemi)*0.52;
   vec3 lit=vCol*(amb+d1*0.76+d2*0.24)*ao;
   lit+=vec3(0.55,0.78,1.0)*rim*0.26*ao;
   lit+=vec3(1.0,0.98,0.95)*spec;
   float depthFade=clamp(0.84+0.0085*vP.z,0.64,1.08);
   gl_FragColor=vec4(lit*depthFade,1.0);
  }`);
 gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return;
 gl.useProgram(prog);
 gl.enable(gl.DEPTH_TEST);
 gl.clearColor(0,0,0,0);

 const buf=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
 const stride=44;
 for(const [name,cnt,off] of [['pos',3,0],['normal',3,12],['col',3,24],['mat',2,36]]){
  const loc=gl.getAttribLocation(prog,name);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc,cnt,gl.FLOAT,false,stride,off);
 }

 const uAngle=gl.getUniformLocation(prog,'angle');
 const uZoom=gl.getUniformLocation(prog,'zoom');
 const uAspect=gl.getUniformLocation(prog,'aspect');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');

 // Optimal front-facing pocket view (BTN wide open in barrel mouth, zero strand occlusion!)
 const HOME_X=-2.62,HOME_Y=-2.96,HOME_Z=0.22,HOME_ZOOM=1.15;
 let ax=HOME_X,ay=HOME_Y,az=HOME_Z,zoom=HOME_ZOOM;
 let hoverX=0,hoverY=0,drag=null,userInteracting=false;
 let pauseUntil=0,inView=true,raf=0,lastTs=0;
 let resetting=false;

 function resize(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  const w=Math.max(300,Math.round(canvas.clientWidth*dpr));
  const h=Math.max(240,Math.round(canvas.clientHeight*dpr));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  gl.viewport(0,0,canvas.width,canvas.height);
 }

 function draw(ts){
  raf=0;
  resize();
  const dt=lastTs?Math.min(0.05,(ts-lastTs)/1000):0;
  lastTs=ts||0;

  if(resetting){
   const k=Math.min(1,dt*8||0.18);
   ax+=(HOME_X-ax)*k;ay+=(HOME_Y-ay)*k;az+=(HOME_Z-az)*k;zoom+=(HOME_ZOOM-zoom)*k;
   if(Math.abs(HOME_X-ax)+Math.abs(HOME_Y-ay)+Math.abs(HOME_ZOOM-zoom)<0.004){
    ax=HOME_X;ay=HOME_Y;az=HOME_Z;zoom=HOME_ZOOM;resetting=false;
   }
  }else if(!reduce.matches&&!userInteracting&&!document.hidden&&inView&&performance.now()>pauseUntil){
   ay+=dt*0.16;
  }

  const scrollFrac=reduce.matches?0:Math.max(0,Math.min(1,window.scrollY/Math.max(1,window.innerHeight)));
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform3f(
   uAngle,
   ax+(reduce.matches?0:hoverX+scrollFrac*0.26),
   ay+(reduce.matches?0:hoverY+scrollFrac*0.72),
   az
  );
  gl.uniform1f(uZoom,zoom*(1+scrollFrac*0.12));
  gl.uniform1f(uAspect,canvas.width/Math.max(1,canvas.height));
  gl.drawArrays(gl.TRIANGLES,0,verts.length/11);

  if((!reduce.matches&&inView&&!document.hidden&&!userInteracting)||resetting){
   raf=requestAnimationFrame(draw);
  }
 }

 function kick(){if(!raf){lastTs=0;raf=requestAnimationFrame(draw);}}
 function resetView(){resetting=true;pauseUntil=performance.now()+1800;kick();}

 canvas.parentElement.classList.add('ready');
 kick();

 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  userInteracting=true;resetting=false;
  drag=[e.clientX,e.clientY,ax,ay];hoverX=0;hoverY=0;
  kick();
 };
 canvas.onpointermove=e=>{
  if(drag){
   ax=drag[2]+(e.clientY-drag[1])*0.0085;
   ay=drag[3]-(e.clientX-drag[0])*0.0085;
   kick();
  }else if(!reduce.matches&&e.pointerType==='mouse'){
   hoverX=(e.offsetY/Math.max(1,canvas.clientHeight)-0.5)*0.22;
   hoverY=(e.offsetX/Math.max(1,canvas.clientWidth)-0.5)*-0.28;
   kick();
  }
 };
 const endDrag=()=>{if(drag){drag=null;userInteracting=false;pauseUntil=performance.now()+2800;kick();}};
 canvas.onpointerup=endDrag;
 canvas.onlostpointercapture=endDrag;
 canvas.onpointerleave=()=>{hoverX=0;hoverY=0;kick();};
 canvas.ondblclick=resetView;
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();
  resetting=false;
  zoom=Math.max(0.72,Math.min(1.68,zoom*(e.deltaY>0?0.93:1.07)));
  pauseUntil=performance.now()+2400;
  kick();
 },{passive:false});

 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','+','-','='].includes(e.key))return;
  e.preventDefault();
  pauseUntil=performance.now()+2600;
  if(e.key==='Home')resetView();
  else if(e.key==='ArrowLeft')ay+=0.18;
  else if(e.key==='ArrowRight')ay-=0.18;
  else if(e.key==='ArrowUp')ax-=0.18;
  else if(e.key==='ArrowDown')ax+=0.18;
  else if(e.key==='+'||e.key==='=')zoom=Math.min(1.68,zoom*1.08);
  else if(e.key==='-')zoom=Math.max(0.72,zoom*0.92);
  kick();
 };

 const resetBtn=document.getElementById('reset-3d');
 if(resetBtn)resetBtn.onclick=resetView;

 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
   inView=entries[0].isIntersecting;
   if(inView)kick();
  },{threshold:0.05}).observe(canvas);
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&inView)kick();});
 reduce.addEventListener('change',kick);
 addEventListener('resize',kick,{passive:true});
 addEventListener('scroll',()=>{if(inView&&!reduce.matches)kick();},{passive:true});
})();
