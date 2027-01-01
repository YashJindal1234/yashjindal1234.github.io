// Small wireframe engine. Each model is a list of line segments: [x1,y1,z1,x2,y2,z2,accent].
const Holo=(()=>{
const T=Math.PI*2;
const kit=()=>{const s=[];const L=(a,b,c=0)=>s.push([...a,...b,c]);
 const path=(p,c=0,close=false)=>{for(let i=1;i<p.length;i++)L(p[i-1],p[i],c);if(close)L(p[p.length-1],p[0],c)};
 const box=(x,y,z,w,h,d,c=0)=>{const X=[x-w/2,x+w/2],Y=[y-h/2,y+h/2],Z=[z-d/2,z+d/2];
  for(const a of Y)path([[X[0],a,Z[0]],[X[1],a,Z[0]],[X[1],a,Z[1]],[X[0],a,Z[1]]],c,true);
  for(const a of X)for(const b of Z)L([a,Y[0],b],[a,Y[1],b],c)};
 const ring=(x,y,z,r,ax='y',c=0,n=28,a0=0,a1=T)=>{const p=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n,u=r*Math.cos(t),v=r*Math.sin(t);p.push(ax=='y'?[x+u,y,z+v]:ax=='x'?[x,y+u,z+v]:[x+u,y+v,z])}path(p,c)};
 const tube=(x,y,z,r,len,ax,c=0,n=24,k=8)=>{const o=ax=='x'?[len/2,0,0]:ax=='y'?[0,len/2,0]:[0,0,len/2];
  for(const q of[-1,1])ring(x+q*o[0],y+q*o[1],z+q*o[2],r,ax,c,n);
  for(let i=0;i<k;i++){const t=T*i/k,u=r*Math.cos(t),v=r*Math.sin(t),e=ax=='y'?[u,0,v]:ax=='x'?[0,u,v]:[u,v,0];L([x+e[0]-o[0],y+e[1]-o[1],z+e[2]-o[2]],[x+e[0]+o[0],y+e[1]+o[1],z+e[2]+o[2]],c)}};
 const ball=(x,y,z,r,c=1)=>{for(const a of'xyz')ring(x,y,z,r,a,c,16)};
 const slab=(pts,z0,z1,c=0)=>{for(const z of[z0,z1])path(pts.map(p=>[p[0],p[1],z]),c,true);for(const p of pts)L([...p,z0],[...p,z1],c)};
 return{s,L,path,box,ring,tube,ball,slab}};
const base=k=>{k.box(0,-.62,0,1.7,.16,1.15);k.box(0,-.62,0,1.7,.16,.7);
 for(const x of[-.6,0,.6])for(const z of[-.7,.7]){k.tube(x,-.72,z,.25,.16,'z');k.ring(x,-.72,z,.09,'z',0,10)}};
const M={
claw(){const k=kit();// Traced from the assembly drawing in claw/claw-template.pdf, page 3. Jaws shown part open.
 const q=.0084,X=x=>(x-1247)*q,Z=y=>(262-y)*q,b=-.44,t=.05;
 const plate=(pts,y,c=0)=>{for(const v of[y,y+t])k.path(pts.map(p=>[p[0],v,p[1]]),c,true);for(const p of pts)k.L([p[0],y,p[1]],[p[0],y+t,p[1]],c)};
 plate([[X(1119),Z(203)],[X(1375),Z(203)],[X(1375),Z(443)],[X(1119),Z(443)]],b);
 const J=[[1135,231],[1167,231],[1180,162],[1208,111],[1222,98],[1239,98],[1246,103],[1246,143],[1218,165],[1202,222],[1219,231],[1242,231],[1242,253],[1135,253]],a=.3,y=b+t+.02;
 for(const m of[-1,1]){const at=(x,v)=>{const dx=x-1186,dy=v-242,u=1186+dx*Math.cos(a)+dy*Math.sin(a),w=242-dx*Math.sin(a)+dy*Math.cos(a);return[-m*X(u),Z(w)]};
  plate(J.map(p=>at(...p)),y);const pv=at(1186,242);k.tube(pv[0],y+t/2,pv[1],.035,.16,'y',0,10,4);
  const s=at(1234,242),r=at(1139,242),h=[-m*X(1146),Z(343)],v=y+t+.02;
  k.L([s[0],v,s[1]],[0,v,Z(306)],1);k.L([r[0],v,r[1]],[h[0],v,h[1]]);k.ring(h[0],b+t,h[1],.03,'y',0,10);
  const g=at(1246,106),e=at(1246,140);for(const d of[-.13,.17])k.L([g[0],y+d,g[1]],[e[0],y+d,e[1]]);for(const n of[g,e])k.L([n[0],y-.13,n[1]],[n[0],y+.17,n[1]]);
  if(m>0)k.ball((g[0]+e[0])/2-.04,y+.02,(g[1]+e[1])/2,.045)}
 const v=y+t+.02,c=Z(378);k.L([0,v,Z(306)],[0,v,c+.03],1);k.tube(0,b+.1,c,.03,.3,'y',1,10,4);
 k.box(0,b-.29,c,.57,.58,.57);k.ring(0,b,c,.19,'y');
 // Tip the whole claw toward the viewer so the jaws and string can be seen from above.
 const C=Math.cos(.78),S=Math.sin(.78);return k.s.map(([x,y,z,X,Y,Z,h])=>[x,y*C-z*S+.32,y*S+z*C+.3,X,Y*C-Z*S+.32,Y*S+Z*C+.3,h])},
golf(){const k=kit();
 for(const z of[-.92,-.5,.5,.92])k.box(0,-.7,z,1.9,.13,.06);
 for(const x of[-.95,.95])k.box(x,-.7,0,.08,.14,1.9);
 for(const x of[-.55,.12])for(const z of[-.71,.71]){k.tube(x,-.74,z,.27,.2,'z',0,24,x>0?14:8);k.ring(x,-.74,z,.1,'z',0,10)}
 for(const x of[-.55,.12])for(const z of[-.33,.33])k.box(x,-.78,z,.34,.26,.24);
 k.box(.05,-.52,0,1.35,.04,.4);for(let i=0;i<9;i++)k.L([-.55+i*.15,-.5,-.2],[-.55+i*.15,-.5,.2]);
 k.L([.5,-.6,-.95],[.5,-.6,.95]);for(const z of[-.27,.27])k.tube(.5,-.6,z,.12,.07,'z',1,14,7);
 for(const z of[-.72,.72]){k.box(.86,.22,z,.11,1.75,.11);k.box(.74,-.02,z*.86,.09,1.2,.09);
  for(let i=0;i<12;i++)k.L([.86,-.6+i*.14,z-.055],[.86,-.6+i*.14,z+.055]);
  k.tube(.68,.82,z*.84,.17,.06,'z',1,20,10);k.ring(.68,1,z*.84,.08,'z',1,12);k.box(.62,.86,z*1.32,.42,.24,.24)}
 k.box(.86,1.13,0,.08,.12,2.25);k.box(.97,.02,0,.07,.2,1.5);
 for(let i=0;i<10;i++)k.L([.94,1.07,-1+i*.22],[.94,1.19,-1+i*.22]);
 k.box(-.72,-.24,0,.44,.44,.95);k.path([[-.92,-.02,-.45],[-.52,-.02,-.45],[-.52,-.02,.45],[-.92,-.02,.45]],0,true);
 k.ball(-.72,-.34,.08,.11);return k.s},
vex(){const k=kit();base(k);
 for(const z of[-.5,.5]){k.box(-.45,.05,z,.1,1.25,.1);k.box(.3,-.1,z,.1,.95,.1);k.path([[-.45,.68,z],[.3,.38,z],[.95,-.45,z]]);k.path([[-.45,.6,z],[.3,.3,z],[.87,-.5,z]])}
 for(let i=0;i<6;i++){const t=i/5;k.L([.3+.65*t,.38-.83*t,-.5],[.3+.65*t,.38-.83*t,.5])}
 k.tube(-.45,.68,0,.07,1,'z',0,10,4);k.tube(.98,-.55,0,.16,1,'z',0,16,8);
 for(const y of[-.05,.05])k.ring(.5,.42,0,.3+Math.abs(y),'y',1);k.ring(.5,.47,0,.18,'y',1);k.ring(.5,.37,0,.18,'y',1);
 k.ring(1.85,-.95,0,.42,'y',0,6);k.ring(1.85,-.85,0,.36,'y',0,6);k.tube(1.85,-.35,0,.05,1.1,'y',0,8,4);k.ring(1.85,-.55,0,.24,'y',1);k.ring(1.85,-.45,0,.24,'y',1);return k.s},
grip(){const k=kit();// Proportions measured from the team's promo sheet, in shaft diameters: base 2.7 x 2.45, cap 1.4. The handle is drawn a little shorter than the sheet (6.2 tall, not 7.4).
 const D=.33,X=.45,Z=.41,y0=-1,y1=-.66,r=.17,o=[],n=[];
 for(let i=0;i<=10;i++){const t=Math.PI/2+Math.PI*i/10;o.push([-X+r+r*Math.cos(t),y0+r+r*Math.sin(t)]);n.push([-X+r+(r-.055)*Math.cos(t),y0+r+(r-.055)*Math.sin(t)])}
 const outer=[[X,y1],...o,[X,y0]],inner=[[X,y0+.05],...n.slice().reverse(),[-.02,y1-.055],[.06,y1-.12],[.13,y1-.05],[X,y1-.05]];
 for(const z of[-Z,Z]){k.path(outer.map(p=>[...p,z]));k.path(inner.map(p=>[...p,z]),1);k.L([X,y0,z],[X,y0+.05,z],1);k.L([X,y1-.05,z],[X,y1,z],1)}
 for(const p of[[X,y0],[X,y1],o[0],o[3],o[5],o[7],o[10]])k.L([...p,-Z],[...p,Z]);
 for(const p of[[X,y0+.05],[X,y1-.05],[-.02,y1-.055],[.06,y1-.12],[.13,y1-.05]])k.L([...p,-Z],[...p,Z],1);
 const h=y1+.4,w=[[-.12,y1],[-.12,h]];for(let i=0;i<=6;i++){const t=Math.PI/2*(1-i/6);w.push([X-.16+.16*Math.cos(t),h-.16+.16*Math.sin(t)])}w.push([X,y1]);k.slab(w,-Z,-Z+.05);
 const R=D/2,top=y1+D*5.85,z=.04;for(const[y,q]of[[y1,.24],[y1+.05,.19],[top-.26,.23],[top-.03,.23],[top,.2]])k.ring(0,y,z,q,'y');
 for(let i=0;i<=9;i++)k.ring(0,y1+.14+i*(top-.36-y1-.14)/9,z,R,'y',0,24);
 for(let i=0;i<10;i++){const t=T*i/10,c=Math.cos(t),v=Math.sin(t);k.path([[y1,.24],[y1+.05,.19],[y1+.14,R],[top-.34,R],[top-.26,.23],[top-.03,.23],[top,.2]].map(([y,q])=>[q*c,y,z+q*v]))}
 return k.s},
chair(){const k=kit();const s=-.24;k.box(0,-.62,0,1.6,.76,1.2);k.box(.02,s+.02,0,1.72,.04,1.32);
 for(const z of[-.24,.24])k.path([[-.8,-1,z],[.8,-1,z],[.8,s,z],[-.8,s,z]],0,true);
 for(const x of[-.4,0,.4]){k.path([[x,-1,-.6],[x,s,-.6],[x,s,.6],[x,-1,.6]],0,true);for(const z of[-.64,.64])k.box(x,-.58,z,.09,.46,.07,1)}
 for(const z of[-.3,.3])k.slab([[-.72,s],[-.66,s],[-.8,1.02],[-.86,.98]],z-.05,z+.05);
 const B=(z,v)=>[-.735-.12*(v-.45)/.5,v,z];
 k.path([B(-.56,.5),B(-.62,.58),B(-.62,.8),B(-.56,.88),B(.56,.88),B(.62,.8),B(.62,.58),B(.56,.5)],1,true);
 for(const v of[.6,.69,.78])k.L(B(-.2,v),B(.4,v),1);
 return k.s},
siege(){const k=kit();
 for(let j=0;j<6;j++){const t=j/6*Math.PI/2;k.ring(0,.05+.85*Math.sin(t),0,.95*Math.cos(t),'y',j?0:1,32)}
 for(let i=0;i<8;i++){const p=[];for(let j=0;j<=10;j++){const t=j/10*Math.PI/2,a=T*i/8;p.push([.95*Math.cos(t)*Math.cos(a),.05+.85*Math.sin(t),.95*Math.cos(t)*Math.sin(a)])}k.path(p)}
 k.ring(0,-.1,0,.95,'y',0,32);k.ring(0,-.1,0,.6,'y',0,24);
 for(let i=0;i<6;i++){const a=T*i/6+.3,c=Math.cos(a),s=Math.sin(a),q=.13;k.path([[.6*c-q*s,-.1,.6*s+q*c],[1.05*c,-1,1.05*s],[.6*c+q*s,-.1,.6*s-q*c],[.42*c,-.12,.42*s],[1.05*c,-1,1.05*s]])}
 k.tube(0,1.08,0,.04,.36,'y',0,8,4);k.ball(0,1.33,0,.1);
 for(const z of[-.28,.28])k.ring(.86,.4,z,.13,'x',1,16);return k.s},
bike(){const k=kit();const y=-1;
 for(const z of[-1.3,-.55,.55,1.3])k.L([-2.2,y,z],[2.2,y,z],Math.abs(z)<1?1:0);
 for(let i=0;i<6;i++){k.L([-2.1+i*.8,y,1],[-1.75+i*.8,y,1]);k.tube(-2+i*.8,y+.2,-.55,.035,.4,'y',1,8,4)}
 for(let i=0;i<5;i++){const h=[1.3,.8,1.6,1,1.25][i],x=-1.8+i*.9;k.box(x,y+h/2,-1.75,.72,h,.6);for(let j=1;j<h/.3;j++)k.L([x-.36,y+j*.3,-1.45],[x+.36,y+j*.3,-1.45])}
 const w=y+.36,a=[-.55,w,0],b=[.6,w,0],m=[-.05,w-.02,0],s=[-.22,w+.55,0],h=[.42,w+.55,0];
 for(const q of[a,b]){k.ring(q[0],q[1],0,.36,'z',0,32);k.ring(q[0],q[1],0,.32,'z',0,32);for(let i=0;i<8;i++){const t=T*i/8;k.L(q,[q[0]+.32*Math.cos(t),q[1]+.32*Math.sin(t),0])}}
 k.path([a,m,s,a],1);k.path([m,h,s],1);k.L(h,b,1);k.path([[-.26,w+.67,0],s]);k.L([-.38,w+.68,0],[-.12,w+.68,0]);k.path([[.38,w+.7,-.2],[.38,w+.7,.2]]);k.L(h,[.38,w+.7,0]);k.ring(m[0],m[1],0,.1,'z',0,14);return k.s}};
// Draw once. o: {ang, tilt, show 0..1 (build-up from the ground), line, hot, w}
function draw(c,W,H,model,o){const{ang=0.6,tilt=.36,show=1,line='159,226,255',hot='255,98,56',w=1.2,floor=true,scale=1,glow=true,cy=0}=o;
 c.clearRect(0,0,W,H);const S=Math.min(W/4.7,H/3.4)*scale,ca=Math.cos(ang),sa=Math.sin(ang),ct=Math.cos(tilt),st=Math.sin(tilt);
 const P=(x,yy,z)=>{const y=yy-cy,X=x*ca+z*sa,Z=-x*sa+z*ca,Y=y*ct-Z*st,D=y*st+Z*ct,f=6/(6-D);return[W/2+X*S*f,H/2-(Y+.02)*S*f,D]};
 const stroke=(a,b,col,al,lw)=>{c.strokeStyle=`rgba(${col},${al})`;c.lineWidth=lw;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()};
 if(floor)for(let i=-5;i<=5;i++){const q=i*.5,e=2.5,al=.2*(1-Math.abs(i)/6.5);stroke(P(q,-1.02,-e),P(q,-1.02,e),line,al,1);stroke(P(-e,-1.02,q),P(e,-1.02,q),line,al,1)}
 const top=-1.05+show*2.75;c.lineCap='butt';
 for(const g of model){let[x,y,z,X,Y,Z,h]=g;if(Math.min(y,Y)>top)continue;const near=show<1&&top-Math.max(y,Y)<.18;const a=P(x,y,z),b=P(X,Y,Z),d=(a[2]+b[2])/2,al=Math.max(.2,Math.min(1,.62+d*.27)),col=h?hot:near?'255,255,255':line;
  if(glow)stroke(a,b,col,al*.12,w*5);stroke(a,b,col,al,w)}
 if(show<1){const q=[P(-1.6,top,-1.4),P(1.6,top,-1.4),P(1.6,top,1.4),P(-1.6,top,1.4)];c.fillStyle=`rgba(${line},.09)`;c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();q.forEach((p,i)=>stroke(p,q[(i+1)%4],line,.7,1))}}
function mount(cv,key,opt={}){const c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let m=M[key](),base=opt.ang??.65,sway=0,size1=opt.scale||1,cy=opt.cy||0,ang=base,tilt=.36,show=still?1:0,W=0,H=0,on=false,last=0,drag=null;
 const paint=()=>draw(c,W,H,m,{...opt,scale:size1,cy,ang,tilt,show});
 const size=new ResizeObserver(()=>{const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*r);cv.height=Math.round(H*r);c.setTransform(r,0,0,r,0,0);paint()});size.observe(cv);
 const tick=t=>{if(!on)return;const dt=Math.min(50,t-last);last=t;if(!drag){sway+=dt*.00035;ang=base+.55*Math.sin(sway)}if(show<1)show=Math.min(1,show+dt/1300);paint();requestAnimationFrame(tick)};
 const see=new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on&&!still){on=true;last=performance.now();requestAnimationFrame(tick)}else if(!v)on=false});see.observe(cv);
 cv.style.touchAction='pan-y';cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,ang,tilt];cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!drag)return;ang=drag[2]+(e.clientX-drag[0])*.009;tilt=Math.max(-.1,Math.min(1.2,drag[3]+(e.clientY-drag[1])*.006));if(still)paint()});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{if(!drag)return;base=ang;sway=0;drag=null});
 return{set(k,a,z,c=0){m=M[k]();cy=c;base=ang=a;sway=0;size1=z;show=still?1:0;if(still)paint()}}}
return{mount,draw,M}})();
