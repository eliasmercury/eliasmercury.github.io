import{C as e,D as t,E as n,F as r,I as i,L as a,R as o,b as s,c,g as l,i as u,l as d,o as f,p,r as m,t as h,v as g}from"./WebGLRenderer-BYzFZWdN.js";var _=(e,t,n)=>e+(t-e)*n,v=e=>Math.min(1,Math.max(0,e)),y=e=>v(e)**2*(3-2*v(e)),b=e=>e===20?1:e===10?.84:.68,x={20:[.757,1,.22],10:[1,.545,.195],5:[.82,.89,1]};function S({canvas:r,scene:i,disc:a,camera:o,spindle:s,stacks:c,stamp:l,surface:u}){let f=[],p=()=>{let e=u(!0);return f.push(e),e},m=Array.from(r.parentElement.querySelectorAll(`[data-end]`)),h=c.map((e,t)=>{let n=new d(a,p());return s.add(n),{i:t,stack:e,plates:[e.inner,e.outer,n].map((e,t)=>({mesh:e,material:t===2?n.material:p(),at:+(t===2),kg:20,original:e.material,index:t})),lock:p(),original:e.clamp.material,release:0,prev:`20,20`,time:1}}),g=new d(a,p());g.visible=!1,g.renderOrder=10,i.add(g);let S=new t,C=new e,w=new n,T=.57,E=.43,D=1,O=0,k=null,A=null;function j(e,t,n){e.uniforms.insignia.value=l(t),e.uniforms.tint.value.fromArray(x[t]),e.uniforms.size.value=b(t),e.uniforms.alpha.value=n}function M(){for(let{plates:e,stack:t,original:n}of h){t.clamp.material=n,t.outer.visible=!0;for(let t of e)t.mesh.material=t.original,t.index===2&&(t.mesh.visible=!1)}g.visible=!1}function N(e){let t=e.weight;e.running=!1;let n=e.still?1:1-Math.exp(-e.dt*19);T=_(T,e.az,n),E=_(E,e.el,n),D=_(D,e.zoom,n),Math.abs(T-e.az)+Math.abs(E-e.el)+Math.abs(D-e.zoom)>.001&&(e.running=!0);let i=v((r.clientHeight-100)/r.clientWidth);C.set(E+.55*(i-.69),-T,0,`XYZ`),S.setFromEuler(C),s.quaternion.slerp(S,t);let a=y((D-1)/.43);o.position.z=_(o.position.z,11.4-4.78*a,t)}function P(e,t,n,r,i){let a=e.weight,c=e.still?2:e.dt,l=e.drag,u=o.projectionMatrix.elements,d=r<=315?44:Math.max(46,r*.095),f=r<=315?51:Math.max(75,Math.min(122,r*.18)),p=Math.max(.44,1-(d+f)/r),x=_(1,Math.min(.985/i.x,p/i.y)*(D>1?1+(D-1)*.09:D),a);for(let e of[0,5,8,9])u[e]*=x;if(u[9]-=(f-d)/r*a,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld(),l)k||(O=0),O=Math.min(1,O+c*9),k={...l,load:e.load},A=null;else if(k){let t=k.from,n=t!==null&&e.load[t].length<k.load[t].length;n&&(h[t].plates[k.load[t].length-1].at=1);let r=k.target!==null&&e.load[k.target].length>k.load[k.target].length?k.target:n?null:t;if(r!==null){let t=e.load[r].length-1;h[r].plates[t].at=1,A={side:r,age:0,start:g.position.clone(),q:g.quaternion.clone(),kg:k.kg}}k=null}let T=e.ends;for(let{i,stack:s,plates:d,lock:f}of h){let p=s.side,g=h[i],x=e.load[i],S=x.join(`,`),C=l&&l.from===i;g.prev!==S&&(g.time=0,g.prev=S),g.time+=c;let E=d.some(e=>e.at!==+!x[e.index]),D=E||C||g.time<.14;g.release=v(g.release+(D?1:-1)*c*9),(E||D||g.release>0)&&(e.running=!0);let O=y(g.release);s.clamp.material=f;let k=2.82+x.length*.3;s.clamp.position.z=_(s.clamp.position.z,p*_(k,4.52,O),a),s.clamp.rotation.z+=O*1.65,f.uniforms.alpha.value=1-y((O-.52)/.48)*a,s.clamp.visible=f.uniforms.alpha.value>.001;for(let t of d){let{index:n,mesh:r,material:o}=t,s=x[n],l=C&&n===x.length-1,u=2.87+n*.3;s&&s!==t.kg&&(t.kg=s,t.at=1),e.still?t.at=+!s:s?(!n||d[n-1].at<.6)&&(!A||A.side!==i||n!==x.length-1)&&(t.at=v(t.at-c*3.1)):(n===2||d[n+1].at>.42)&&g.release>.55&&(t.at=v(t.at+c*3.8));let f=y(t.at),m=s&&t.at<1?1:1-y((f-.73)/.27),h=_(n===2?0:1,m,a);l&&(h=0),r.material=o,r.visible=h>.001,r.visible&&(j(o,a<.5?20:t.kg,h),r.position.z=_(n===2?p*u:r.position.z,p*_(u,4.58+n*.32,f),a),r.rotation.z=_(n===2?0:r.rotation.z,(i?-.15:.12)+(n-1)*.43+f*1.35,a))}let M=p*(2.87+Math.max(0,x.length-1)*.3),N=M*t.z;w.copy(t).multiplyScalar(M).project(o);let P=T[i];P.x=(1+w.x)*n/2,P.y=(1-w.y)*r/2,P.radius=b(x.at(-1)??20)*u[5]*r*.5/(o.position.z-N);let F=m[i];if(F){let e=Math.max(22,Math.min(P.radius*.95,n*.185,r*.24));F.style.setProperty(`--px`,P.x.toFixed(2)+`px`),F.style.setProperty(`--py`,P.y.toFixed(2)+`px`),F.style.setProperty(`--pr`,e.toFixed(2)+`px`),F.style.zIndex=N>0?`4`:`3`}}if(g.visible=!1,l){g.visible=!0,j(g.material,l.kg,1);let i=Math.min(n-15,Math.max(15,l.x)),a=Math.min(r-15,Math.max(15,l.y)),c=o.position.z*.4;if(w.set(i/n*2-1,1-a/r*2,0).unproject(o),w.sub(o.position).multiplyScalar((c-o.position.z)/w.z).add(o.position),g.quaternion.setFromEuler(C.set(-.19,.74*(i/n-.5),-.12,`XYZ`)),l.from!==null&&O<1){let n=h[l.from].stack,r=n.side*(2.87+.3*(e.load[l.from].length-1));g.position.copy(t).multiplyScalar(_(r,4.48*n.side,y(O*2.7))).lerp(w,y((O-.31)/.69)),g.quaternion.slerp(s.quaternion,1-y(O))}else g.position.copy(w);e.running=!0}else if(A){A.age+=c;let n=y(A.age/.14);g.visible=!0;let r=h[A.side].stack.side*(4.58+Math.max(0,e.load[A.side].length-1)*.32);g.position.copy(A.start).lerp(w.copy(t).multiplyScalar(r),n);let i=Math.max(0,e.load[A.side].length-1),a=(A.side?-.15:.12)+(i-1)*.43+1.35;S.copy(s.quaternion).multiply(g.quaternion.setFromEuler(C.set(0,0,a))),g.quaternion.copy(A.q).slerp(S,n),j(g.material,A.kg,1),n>=1&&(A=null),e.running=!0}e.ready=!0}return{original:M,approach:N,place:P,dispose:()=>f.forEach(e=>e.dispose())}}var C=Math.PI*2;function w(e=20){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`black`,n.fillRect(0,0,1024,1024),n.translate(512,512),n.textAlign=`center`,n.textBaseline=`middle`;let r=`#f00`,i=`#0f0`,a=`#00f`;function o(e,t,r,i=0,a=C){n.beginPath(),n.arc(0,0,e,i,a),n.lineWidth=t,n.strokeStyle=r,n.stroke()}function s(e,t,r,i,a){n.fillStyle=a,n.font=`900 ${t}px Arial, sans-serif`,n.strokeStyle=a,n.lineWidth=t*.028,n.strokeText(e,r,i),n.fillText(e,r,i)}function c(e,t,r,i){n.save(),n.font=`900 ${r}px Arial, sans-serif`;let a=Array.from(e,e=>(n.measureText(e).width+7)/t);n.rotate(-a.reduce((e,t)=>e+t,0)/2);for(let o=0;o<e.length;o++)n.rotate(a[o]/2),s(e[o],r,0,-t,i),n.rotate(a[o]/2);n.restore()}o(402,3,a),o(379,2,a),o(170,3,a),o(181,2,a);for(let e=0;e<144;e++)n.fillStyle=e%36==0?i:a,n.fillRect(-1.6,-396,3.2,e%6==0?13:7),n.rotate(C/144);for(let t of[-1,1]){let a=t*Math.PI/2;o(351,5,i,a-.39,a-.25),o(351,5,i,a+.25,a+.39),n.save(),n.translate(285*t,0),n.transform(.9,0,-.035,1,0,0),s(String(e),134,0,-27,i),s(`K G`,56,0,58,r),n.restore()}n.save(),n.translate(-87,206),n.transform(5.2,0,-.94,4.7,0,0),n.fillStyle=i,n.fill(new Path2D(`M0 0H5V16H14V21H0ZM16 21V0H21L26 8L31 0H36V21H31V8L26 15L21 8V21Z`)),n.restore(),c(`LIVING MOTION`,301,60,r);let l=new f(t);return l.anisotropy=4,l}function T(){let e=new Uint8Array(256*256),t=2678;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+1013904223>>>0,e[n]=t>>>24;let n=new c(e,256,256,a);return n.wrapS=n.wrapT=o,n.magFilter=r,n.minFilter=i,n.generateMipmaps=!0,n.needsUpdate=!0,n}var E=0,D=1,O=2,k=3,A=4,j=5,M=6;function N(e){let t=[],n=[],r=[],i=[],a=[];function o(e,o,s=168,c=0,l=0){let u=i.length,d=o.length,f=o.map(([e,t],n)=>{let[r,i]=o[Math.max(0,n-1)],[a,s]=o[Math.min(d-1,n+1)],c=Math.hypot(e-r,t-i)||1,l=Math.hypot(a-e,s-t)||1,u=(t-i)/c+(s-t)/l,f=(r-e)/c+(e-a)/l,p=Math.hypot(u,f)||1;return[u/p,f/p]});for(let p=0;p<=s;p++){let m=C*p/s,h=Math.cos(m),g=Math.sin(m);for(let m=0;m<d;m++){let[_,v]=o[m],[y,b]=f[m];if(t.push(_*h+c,_*g+l,v),n.push(h*y,g*y,b),r.push(p/s,v),i.push(e),m===d-1||p===s)continue;let x=u+p*d+m;a.push(x,x+d,x+1,x+1,x+d,x+d+1)}}}function s(e,t,n,r,i=.005,a=64){o(e,[[t-i,n],[t,n+i],[t,r-i],[t-i,r]],a)}e(o,s);let c=new p;return c.setIndex(a),c.setAttribute(`position`,new l(t,3)),c.setAttribute(`normal`,new l(n,3)),c.setAttribute(`uv`,new l(r,2)),c.setAttribute(`finish`,new l(i,1)),c}function P(e){e(E,[[.996,-.078],[1,-.066],[1,-.043],[.994,-.038],[.994,.038],[1,.043],[1,.066],[.996,.078]]),e(D,[[.994,-.036],[.999,-.032],[.999,.032],[.994,.036]]);for(let t of[1,-1]){function n(n,r){e(n,t===1?r:r.reverse().map(([e,t])=>[e,-t]))}n(E,[[.996,.078],[.996,.104],[.989,.125],[.974,.139],[.958,.146],[.93,.146],[.926,.141],[.912,.141],[.907,.146],[.871,.146],[.855,.139],[.837,.106],[.824,.098],[.806,.098]]),n(D,[[.926,.142],[.913,.142]]),n(A,[[.806,.098],[.802,.096],[.796,.093],[.381,.093],[.375,.094],[.368,.103],[.364,.107],[.359,.108],[.355,.105],[.35,.105],[.34,.108],[.302,.108]]),n(E,[[.302,.108],[.288,.111],[.267,.126],[.253,.132],[.234,.132]]),n(k,[[.234,.132],[.221,.132],[.214,.12]]),n(O,[[.218,.119],[.215,.132],[.208,.138],[.183,.138],[.176,.135],[.17,.138],[.139,.138],[.127,.126],[.127,0]])}}function F(e,t){t(O,.077,-2.72,2.72),t(j,.078,-.36,.36);for(let n of[-1,1]){let r=(e,r,i,a)=>t(e,r,n>0?i:-a,n>0?a:-i);r(j,.078,.62,1.64),r(j,.078,1.71,2.54),r(k,.078,1.664,1.687),r(k,.096,2.54,2.57),r(k,.194,2.595,2.646),r(D,.195,2.609,2.63),r(M,.12,2.71,4.26),r(k,.121,4.18,4.206);for(let t of[[[.077,2.57],[.18,2.57],[.19,2.58],[.19,2.71],[.18,2.72],[.119,2.72]],[[.12,4.258],[.115,4.27],[.103,4.273],[.095,4.265],[.095,4.257]],[[.095,4.258],[0,4.258]]])e(t.length===2?k:O,n===1?t:t.reverse().map(([e,t])=>[e,-t]),64)}}function I(e,t){e(k,[[.126,-.092],[.18,-.092],[.194,-.085],[.204,-.062],[.204,.069],[.19,.088],[.17,.098],[.136,.098],[.126,.086],[.126,-.092]],48),t(D,.211,-.056,.054,.008,48),t(O,.21,.055,.073,.004,48);for(let t=0;t<6;t++){let n=C*t/6;e(O,[[.017,.096],[.017,.102],[.014,.106],[.009,.106],[.008,.099]],6,Math.cos(n)*.158,Math.sin(n)*.158)}}var L=`
  uniform float size;
  attribute float finish;
  varying vec3 vNormal, vEye, vObject, vTangent;
  varying float vAxial;
  varying vec2 vUV;
  flat varying float vFinish;
  void main() {
    vec3 machined = position;
    // Keep every bore exactly 50 mm while changing the outside diameter.
    float radius=length(position.xy);
    machined.xy *= 1. - (1.-size)*clamp((radius-.21)/.79,0.,1.)/max(radius,.127);
    vec4 p = modelViewMatrix * vec4(machined, 1.);
    vEye = -p.xyz;
    vNormal = normalMatrix * normal;
    vObject = position;
    vAxial = abs(normal.z);
    vTangent = normalMatrix[0] * (position.z < 0. ? -1. : 1.);
    vFinish = finish;
    vUV = uv;
    gl_Position = projectionMatrix * p;
  }
`,R=`
  uniform sampler2D insignia, grain;
  uniform float alpha, focus;
  varying vec3 vNormal, vEye, vObject, vTangent;
  varying float vAxial;
  varying vec2 vUV;
  flat varying float vFinish;
  uniform vec3 tint;
  float panel(float x, float center, float width, float feather) {
    return 1. - smoothstep(width, width + feather, abs(x - center));
  }
  float level(vec3 mask) {
    return dot(mask, vec3(1.,1.,-.6));
  }
  void main() {
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(vEye);
    vec2 polar = vec2(vUV.x*6.28, vUV.y);
    vec2 plane = vObject.xy;
    float radial = length(plane);
    float grit = texture2D(grain, mix(plane, polar, step(.8,abs(vObject.z))) * 2.8).r - .5;
    float coverage = 0., enamel = 0., occlusion = 1.;
    vec2 leather = mix(plane, polar, step(.8,abs(vObject.z)));
    float coarse = texture2D(grain,leather*.83).r-.5;
    float flakes = smoothstep(.31,.5,grit) * smoothstep(-.18,.24,coarse);
    float wear = grit*.73+coarse*.27;
    vec2 bevel = vec2(0.);
    float imprint = 0.;
    if (vFinish == 4.) {
      vec2 uvMark = .5 + plane*vec2(sign(vObject.z), 1.)*.5;
      vec3 mask = texture2D(insignia,uvMark).rgb;
      // Opposite samples give a rounded bevel on the letters and a shallow
      // relief on the registration marks, both stable under minification.
      vec2 dx = vec2(.0022,0.);
      vec2 dy = dx.yx;
      vec3 left = texture2D(insignia,uvMark-dx).rgb;
      vec3 top = texture2D(insignia,uvMark+dy).rgb;
      bevel = vec2(level(left)-level(texture2D(insignia,uvMark+dx).rgb),
                   level(texture2D(insignia,uvMark-dy).rgb)-level(top));
      vec3 stampShadow = texture2D(insignia,uvMark+vec2(-.004,.006)).rgb;
      coverage = min(1., mask.r+mask.g);
      imprint = max(0.,max(stampShadow.r,stampShadow.g)-coverage);
      n = normalize(n + .95*(vTangent*bevel.x + cross(n,vTangent)*bevel.y));
      occlusion = (1.-.6*mask.b)*(1.-.68*imprint)*smoothstep(.26,.359,radial)*(1.-.67*smoothstep(.706,.843,radial));
      enamel = mask.g;
    }

    vec3 reflection = reflect(-eye,n);
    float sky = dot(reflection,vec3(-.25,.95,.18));
    float key = max(0.,dot(n,vec3(-.34,.83,.44)));
    float rim = max(0.,dot(n,vec3(.62,.67,-.4)));
    float fresnel = pow(1.-clamp(dot(n,eye),0.,1.),3.);
    float strip = panel(sky,.47,.085,.16) + .75*panel(sky,-.67,.04,.07);
    float glint = panel(reflection.x,.69,.07,.08)*smoothstep(-.8,.4,reflection.y);

    // Display-space palette for a transparent sRGB canvas.
    vec3 base = vec3(.048,.052,.056) + vec3(.13,.14,.15)*key + .07*rim;
    float gloss = .048*strip + .08*glint + .18*rim*rim + .19*fresnel;
    float topLight = clamp(dot(-vEye.xy,vec2(-.5,.87)),-1.,1.);
    float sweep = panel(sky,.64,.04,.32);
    float edgeLight = smoothstep(-.25,.78,topLight);
    vec3 rubber = base*(.75+.17*topLight)+gloss + .035*sweep + .04*edgeLight;
    rubber += (.14*wear + .17*flakes)*(.4+.9*key+.25*fresnel);
    rubber += vec3(.67,.93,.17) * pow(rim,4.)*(.46+.33*grit);
    vec3 color = rubber*occlusion;
    if (vFinish == 1. || coverage>0.) {
      vec3 pigment = (vFinish==1. || enamel>.1) ? tint : vec3(.98,.985,.94);
      float shine = clamp(.74+.46*key+.07*rim+.07*grit-.23*imprint,.35,1.15);
      color = mix(color, pigment*shine+.62*gloss, max(coverage,float(vFinish==1.)));
      color += .21*max(0.,bevel.y-bevel.x*.5);
      color *= 1.-.27*max(0.,bevel.x-bevel.y*.55);
    }
    if (vFinish == 3.) color = .4*base + .65*gloss;
    if (vFinish == 2. || vFinish >= 5.) {
      float soft = .18*sky+.13*key+.18*rim;
      float light = .27 + soft + .66*strip + .84*glint +
          .42*panel(sky,.78,.02,.034) + .2*panel(sky,-.4,.015,.04);
      float recess = panel(sky,.05,.055,.085);
      color = mix(vec3(.045,.054,.062),vec3(.88,.95,1.)*light,1.-.86*recess);
      color += vec3(.27,.34,.15) * panel(sky,-.82,.012,.09);
      color += .075 * grit + .12 * fresnel;
      if (vFinish == 2. && radial < .22 && abs(vObject.z)<.2) {
        float tool = radial * 500.;
        float brushed = sin(tool*6.28)*(1.-smoothstep(.26,.88,fwidth(tool)));
        float rays = .5+.5*cos(atan(plane.y,plane.x)*4.+.72+3.*reflection.x);
        float face = smoothstep(.42,.91,vAxial);
        vec3 steel = vec3(.91,.935,.96)*(.22+.68*rays+.08*brushed+.09*wear);
        color = mix(color,steel,face*.65)+.08*sweep;
        color += .2*vec3(.8,1.,.2)*smoothstep(.6,.9,-reflection.y);
      }
      if (vFinish == 5.) {
        vec2 groove = vec2(vUV.x*26.,vUV.y*52.);
        float diamond = cos(6.283*groove.x)*cos(6.283*groove.y);
        float contrast = 1.-smoothstep(.23,.77,length(fwidth(groove)));
        color = color*.67+.11+contrast*.25*diamond+.13*grit;
      }
      if (vFinish == 6.) {
        float line = vUV.y * 64.;
        color += .1*cos(6.283*line)*(1.-smoothstep(.2,.8,fwidth(line)));
      }
    }
    // Flag and bounce from the floor on the hero close-up.
    float falloff = smoothstep(-.8, .75, -vEye.y);
    color *= mix(1.,.68+.46*falloff,focus*.9);
    gl_FragColor = vec4(color,alpha);
  }
`;function z(e,t,n){let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)}function B(e,t,n,r,i,a,o){let{x:s,y:c,z:l}=t,u=1/0,d=1/0,f=-1/0,p=-1/0;function m(e,t){let r=n-e*l,i=t*t,a=r*r-i*(1-l*l),o=(r*e-i*l)/a,m=Math.sqrt(Math.max(0,o*o*s*s-(e*e*s*s-i*(1-s*s))/a)),h=Math.sqrt(Math.max(0,o*o*c*c-(e*e*c*c-i*(1-c*c))/a));u=Math.min(u,o*s-m),f=Math.max(f,o*s+m),d=Math.min(d,o*c-h),p=Math.max(p,o*c+h)}for(let e of[-1,1])m(e*(r-.15),1),m(e*(i+.15),1),m(e*(a+.1),.214),m(e*4.28,.123);if(o>0){let e=u,t=f,n=d,r=p;u=d=1/0,p=f=-1/0,m(i-.123,1),m(i+.123,1),u=e+(u-e)*o,f=t+(f-t)*o,d=n+(d-n)*o,p=r+(p-r)*o}let h=Math.max(p-d,(f-u)/e.aspect),g=1.88/(h+o*(Math.max(p-d,f-u)/Math.min(1,e.aspect)-h));e.zoom=g*Math.tan(e.fov*Math.PI/360),e.updateProjectionMatrix();let _=e.projectionMatrix.elements;return _[8]=(u+f)*g/(2*e.aspect),_[9]=(p+d)*g/2,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),{x:(f-u)/(h*e.aspect),y:(p-d)/h}}function V(e){let t=new h({canvas:e,alpha:!0,antialias:!0,powerPreference:`low-power`});t.setClearColor(0,0);let r=new g,i=new m(38,1,.1,30),a=new s;r.add(a);let o=new n,c=w(),l=new Map([[20,c]]);function f(e){return l.has(e)||l.set(e,w(e)),l.get(e)}let p=T(),_=N(F),v=N(P),y=N(I);function b(e){return new u({uniforms:{insignia:{value:c},grain:{value:p},alpha:{value:1},focus:{value:0},size:{value:1},tint:{value:new n(.757,1,.22)}},vertexShader:L,fragmentShader:R,transparent:e})}let x=b(!0),C=b(!1),E=new d(_,x);a.add(E);let D=[1,-1].map(e=>{let t=new d(v,x),n=new d(v,e===1?C:x),r=new d(y,x);return a.add(t,n,r),{side:e,inner:t,outer:n,clamp:r}}),O=S({canvas:e,scene:r,disc:v,camera:i,spindle:a,stacks:D,stamp:f,surface:b}),k=!1,A=0,j=0;function M(n=0,s=0,c=0,l=0,u=0,d=null){if(k||t.getContext().isContextLost())return;let f=e.clientWidth,p=e.clientHeight;if(f<1||p<1)return;let m=Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(14e5/(f*p))),h=Math.max(1,Math.round(f*m)),g=Math.max(1,Math.round(p*m));(A!==h||j!==g)&&(A=h,j=g,t.setSize(A,j,!1),i.aspect=f/p);let _=d&&d.weight>0;_||O.original();let v=z(n,0,.425),y=z(n,.39,1),b=Math.sin(s),S=.76-.355*v+.425*y+.111*b,w=z(c,.75,1),T=1-z(c,.02,.69),M=(.415+l)*w+(S+l)*T,N=(.565+.115*v-.07*y+.059*b)*(1-c)-.095*c+u,P=1-z(c,.68,.77);x.uniforms.alpha.value=P,C.uniforms.focus.value=c,E.visible=P>0,E.position.z=-1.38*z(c,.61,.77),a.rotation.set(0,-M,N,`ZYX`);let F=2.87+.34*z(n,.63,1),I=3.17+1.32*z(n,.5,.97),L=3.42+2.16*z(n,.35,.92);for(let e of D)e.inner.visible=e.clamp.visible=P>0,e.side<0&&(e.outer.visible=P>0),e.inner.position.z=e.side*F,e.outer.position.z=e.side*I,e.clamp.position.z=e.side*L,e.side===1&&(e.clamp.position.z+=.63*z(c,.065,.51)),e.inner.rotation.z=s-.58-.48*y,e.outer.rotation.z=s+(-.39+.61*v-.59*y)*(1-c)+.105*c,e.clamp.rotation.z=s+3.1*y;i.position.z=8.15-.6*v+2.35*y,_&&O.approach(d),o.set(0,0,1).applyQuaternion(a.quaternion);let R=B(i,o,i.position.z,F,I,_?L+(4.42-L)*d.weight:L,w);_&&O.place(d,o,f,p,R),t.render(r,i)}function V(){if(!k){k=!0,O.dispose();for(let e of[v,_,y,x,C,p,...l.values(),t])e.dispose();r.clear()}}return{draw:M,dispose:V}}export{V as mountBarbell};