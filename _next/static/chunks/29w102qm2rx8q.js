(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,25887,e=>{"use strict";var t=e.i(43476),a=e.i(71645),i=e.i(27225),r=e.i(48086),n=e.i(4790),s=e.i(90072),l=e.i(42985),o=e.i(76900),d=e.i(39278);let u={landing:{speed:1,density:1,parallax:1},work:{speed:.85,density:.7,parallax:.8},case:{speed:.6,density:.8,parallax:.9},quiet:{speed:.4,density:.5,parallax:.6}},p=null;function c(e,t){if(p){if(p.w!==e||p.h!==t){let a=e/p.w,i=t/p.h;for(let e=0;e<320;e++)p.x[e]*=a,p.y[e]*=i;p.w=e,p.h=t}}else p=function(e,t){let a,i=(a=0x13528f1,()=>{let e=a=a+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}),r={w:e,h:t,x:new Float32Array(320),y:new Float32Array(320),d:new Float32Array(320),vx:new Float32Array(320),vy:new Float32Array(320),ph:new Float32Array(320),ox:new Float32Array(320),oy:new Float32Array(320),ovx:new Float32Array(320),ovy:new Float32Array(320),size:new Float32Array(320),alpha:new Float32Array(320),bone:new Uint8Array(320)};for(let a=0;a<320;a++){let n=Math.pow(i(),2.2);r.d[a]=n,r.x[a]=i()*(e+80)-40,r.y[a]=i()*(t+80)-40;let s=.5+2.5*n+.4*i(),l=-Math.PI/2+(i()-.5)*1.6;r.vx[a]=Math.cos(l)*s,r.vy[a]=Math.sin(l)*s,r.ph[a]=i()*Math.PI*2,r.size[a]=1+n*n*5.5+.4*i(),r.alpha[a]=(.32-.22*n)*(.6+.4*i()),r.bone[a]=+(.1>i())}return r}(e,t);return p}let f=`
attribute float aDepth;
attribute float aSize;
attribute float aAlpha;
attribute float aBone;
uniform vec2 uView;
uniform float uDpr;
uniform vec3 uLilac;
uniform vec3 uBone;
varying float vDepth;
varying float vAlpha;
varying vec3 vCol;
void main() {
  vDepth = aDepth;
  vAlpha = aAlpha;
  vCol = mix(uLilac, uBone, aBone);
  gl_PointSize = aSize * uDpr;
  gl_Position = vec4(position.x / uView.x * 2.0 - 1.0, 1.0 - position.y / uView.y * 2.0, 0.0, 1.0);
}
`,v=`
precision mediump float;
varying float vDepth;
varying float vAlpha;
varying vec3 vCol;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  // depth of field: far motes are crisp discs, near ones fully soft (out of focus)
  float edge = mix(0.5, 0.0, smoothstep(0.15, 0.85, vDepth));
  float a = 1.0 - smoothstep(edge, 1.0, r);
  if (a * vAlpha < 0.004) discard;
  gl_FragColor = vec4(vCol, a * vAlpha);
  #include <colorspace_fragment>
}
`;e.s(["Background",0,function({variant:e,accent:p}){let h=(0,a.useRef)(null),y="machine"===(0,i.g)(e=>e.mode);return(0,n.f)(()=>{var t,a;let i,r,n,p,w,m,x,g,A,b,L,M,F,D,j,B,C,E;return h.current&&!y?(t=h.current,a={variant:e},i=new s.P6,r=new s.Sc(-1,1,1,-1,0,1),n=u[a.variant],p=new s.ld,w=new Float32Array(960),m=new Float32Array(320),x=new s.f5(w,3).setUsage(s.DT),g=new s.f5(m,1).setUsage(s.DT),p.setAttribute("position",x),p.setAttribute("aAlpha",g),A={uView:{value:new s.wq(1,1)},uDpr:{value:1},uLilac:{value:new s.Es("#CBB3E8")},uBone:{value:new s.Es("#EDEBE7")}},b=new s.Zg({vertexShader:f,fragmentShader:v,uniforms:A,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),(L=new s.sy(p,b)).frustumCulled=!1,i.add(L),M=null,F=null,D=0/0,j=0,B=0,C=0,E=e=>{let t=e.detail?.index;"number"==typeof t&&(j=t)},{id:"dust",el:t,layer:"full",order:-10,margin:"0px",scene:i,camera:r,init(e){M=e,F=c(innerWidth,innerHeight),p.setAttribute("aDepth",new s.f5(F.d,1)),p.setAttribute("aSize",new s.f5(F.size,1)),p.setAttribute("aBone",new s.f5(Float32Array.from(F.bone),1)),"work"===a.variant&&addEventListener("jj:reel",E),D=(0,o.K)()},update(e){var t,i;if("machine"===e.mode||!F||!M)return!1;let{vw:r,vh:s}=e,u=e.dt;F=c(r,s);let f=(t=n.density,i=M.quality.phone,Math.max(24,Math.min(140,Math.round(r*s/15e3*t*("medium"===M.quality.tier?.75:1)*(i?.6:1))))),v=(0,o.K)(),h=Number.isNaN(D)?0:v-D;D=v,Math.abs(h)>1.5*s&&(h=0),h*=n.parallax;let y=0;"work"===a.variant&&(B+=(34*j-B)*(1-Math.exp(-2.6*u)),y=B-C,C=B);let b=d.C.pointer.fine&&d.C.pointer.moved,L=e.px,E=e.py,U="landing"===a.variant&&l.r.active&&l.r.amp.visible?l.r.amp:null,R=U?U.x+U.w/2:0,P=U?U.y+U.h/2:0,S=U?.62*U.w+30:1,T=U?.62*U.h+30:1,k=r+80,z=s+80,N=n.speed,I=e.t;for(let e=0;e<f;e++){let t=F.d[e],a=.6*Math.sin(.21*I+F.ph[e]),i=F.x[e]+(F.vx[e]*N+a)*u-y*(.25+t),n=F.y[e]+F.vy[e]*N*u-h*(.05+.3*t);i<-40?i+=k:i>r+40&&(i-=k),n<-40?n+=z:n>s+40&&(n-=z),F.x[e]=i,F.y[e]=n;let l=0,o=0,d=0;if(b){let e=i-L,a=n-E,r=Math.hypot(e,a);if(r<120&&r>.001){let i=1-r/120,n=i*i*34*(.45+.55*t);l+=e/r*n,o+=a/r*n}}if(U){let e=(i-R)/S,a=(n-P)/T,r=Math.hypot(e,a);if(r<1.5&&r>.001){let i=1-r/1.5,n=46*i*(.5+.5*t);l+=e/r*n,o+=a/r*n,d=i}}F.ovx[e]+=(38*(l-F.ox[e])-10*F.ovx[e])*u,F.ovy[e]+=(38*(o-F.oy[e])-10*F.ovy[e])*u,F.ox[e]+=F.ovx[e]*u,F.oy[e]+=F.ovy[e]*u;let p=3*e;w[p]=i+F.ox[e],w[p+1]=n+F.oy[e],w[p+2]=0,m[e]=Math.min(.45,F.alpha[e]*(1+.9*d))}return p.setDrawRange(0,f),x.needsUpdate=!0,x.clearUpdateRanges(),x.addUpdateRange(0,3*f),g.needsUpdate=!0,g.clearUpdateRanges(),g.addUpdateRange(0,f),A.uView.value.set(r,s),A.uDpr.value=M.renderer.getPixelRatio(),!0},dispose(){removeEventListener("jj:reel",E),p.dispose(),b.dispose(),i.clear()}}):null},[e,y]),(0,a.useEffect)(()=>{if("work"!==e)return;let t=e=>{let t=e.detail?.index;"number"==typeof t&&(r.G.reel=t)};return window.addEventListener("jj:reel",t),()=>window.removeEventListener("jj:reel",t)},[e]),(0,t.jsx)("div",{ref:h,className:`bg bg--${e}`,"aria-hidden":"true"})}],25887)},83265,e=>{"use strict";var t=e.i(43476),a=e.i(71645),i=e.i(95016);e.s(["Stack",0,function({lines:e,as:r="h2",play:n,className:s,id:l}){let o=(0,a.useRef)(null);return(0,i.f)(o,n,1100+80*Math.max(0,e.length-1)),(0,t.jsx)(r,{ref:o,id:l,className:s?`stack ${s}`:"stack","aria-label":e.join(" "),children:e.map((e,a)=>(0,t.jsx)("span",{className:"ln","aria-hidden":"true",children:(0,t.jsx)("span",{style:{"--i":a},children:e})},a))})}])},95016,e=>{"use strict";var t=e.i(71645);let a={threshold:.18,rootMargin:"0px 0px -8% 0px"};e.s(["f",0,function(e,i,r){(0,t.useEffect)(()=>{let t=e.current;if(!t)return;if(void 0===i){if(t.classList.contains("is-in"))return;if("u"<typeof IntersectionObserver)return void t.classList.add("is-in");let e=new IntersectionObserver(a=>{for(let i of a)i.isIntersecting&&(t.classList.add("is-in"),e.disconnect())},a);return e.observe(t),()=>e.disconnect()}if(i){t.classList.contains("is-out")&&(t.classList.add("is-snap"),t.classList.remove("is-out"),t.offsetWidth,t.classList.remove("is-snap")),t.classList.add("is-in");return}if(!t.classList.contains("is-in"))return;t.classList.remove("is-in"),t.classList.add("is-out");let n=window.setTimeout(()=>{t.classList.add("is-snap"),t.classList.remove("is-out"),t.offsetWidth,t.classList.remove("is-snap")},r);return()=>window.clearTimeout(n)},[e,i,r])}])}]);