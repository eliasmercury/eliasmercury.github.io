import{a as e,c as t,i as n,l as r}from"./sphere-rotation-P_bV_lAz.js";var i=`
  const float PI = 3.14159265359;
  const float TAU = 6.28318530718;

  // Bending the latitudes across the same material coordinates keeps the
  // incised seams attached to their original folds during assembly.
  float latitude(vec2 uv) {
    float a = TAU*uv.x, v = uv.y, belt = sin(PI*v);
    return v + belt*(.073*sin(2.0*a+v*4.4)+.038*cos(3.0*a-v*6.2)
              + .018*sin(5.0*a+v*2.2));
  }

  // The tool paths are periodic at the UV seam and meet both circular end caps.
  float shellLatitude(vec2 uv) {
    float belt = sin(PI*uv.y);
    return uv.y + .035*belt*belt*sin(TAU*2.0*uv.x+uv.y*3.8);
  }
  float land(float x, float lo, float hi, float bevel) {
    return smoothstep(lo-bevel,lo,x)*(1.0-smoothstep(hi,hi+bevel,x));
  }
`,a=`#version 300 es
precision highp float;
in vec2 uv;
out vec2 materialUV;
out vec3 eyePosition, surfaceNormal;
out float echo;
${i}

  uniform float progress, time, aspect, reduced, assembly, orbitAngle, globeDepth;
  uniform vec2 pointer, focus, handTurn;
  uniform vec3 impactA, impactB, impactC;

  mat2 turn(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c,s,-s,c);
  }

  vec3 spine(float d) {
    return vec3(2.45*sin(d*.135+.4) + .54*sin(d*.314-.82),
                .75*sin(d*.16-.9) + .32*cos(d*.305), -d);
  }

  vec3 channelShape(vec2 uv,float travel,float bank) {
    float lat = latitude(uv);
    float mouth = mix(-4.5,travel-3.8,smoothstep(.18,.34,progress))
                + 5.9*smoothstep(.34,.486,progress);
    float d = mix(mouth,53.0,uv.y);
    float clock = time*.19*(1.0-reduced);
    float closure = smoothstep(-.012,.240,progress);
    float opening = mix(1.12*PI,TAU,closure);
    float angle = -PI*.5 + (uv.x-.5)*opening;
    float turnOfBank = .40*sin(d*.177-.8) + .16*sin(d*.33+.75);
    float psi = angle + turnOfBank;
    float swell = .60*cos(3.0*psi+d*.264+.26*sin(clock))
                + .29*sin(2.0*psi-d*.238+.21*sin(clock*.73))
                + .25*cos(psi*4.0-.84*sin(d*.19)+d*.55);
    float fold = .5+.5*cos((d/53.0+lat)*PI*11.0+.45*sin(3.0*psi));
    float radius = 3.05 + swell - .44*fold*fold;
    vec3 chamber = spine(d) - spine(travel);
    chamber.x += cos(angle)*radius*mix(1.88,1.17,closure);
    chamber.y += sin(angle)*radius*mix(.76,.97,closure);
    // The banks rise and fall independently along the open riverbed.
    chamber.y += (1.0-closure)*(.79*sin(d*.37+psi*1.5)+.57*sin(d*.57-psi*2.0))*.68;
    vec2 tangent = (spine(travel+3.0).xy-spine(travel).xy)/3.0;
    chamber.xy += chamber.z*tangent*.85;
    chamber.xy = turn(bank)*chamber.xy;
    float nearWeight = 1.0-smoothstep(1.0,19.0,-chamber.z);
    chamber.xy += nearWeight*(.28*pointer+.075*vec2(sin(clock),cos(clock*.82)));
    chamber.xy += -chamber.z*vec2(.105*aspect,-.012)/1.93;

    return chamber;
  }

  vec3 globeShape(vec2 uv,float bank) {
    float a = TAU*uv.x, theta = PI*uv.y;
    float equator = sin(theta);
    float lat = shellLatitude(uv);
    float end = min(uv.y,1.0-uv.y);
    float joint = abs(fract(6.0*lat+.5)-.5);
    float recess = 1.0-smoothstep(.024,.12,joint);
    float endCollar = land(end,.114,.143,.009);
    float equatorBelt = 1.0-smoothstep(.03,.039,abs(lat-.5));
    float register = abs(fract(4.0*uv.x+.11*sin(TAU*lat)+.5)-.5);
    float axialSeam = (1.0-smoothstep(.006,.030,register))*smoothstep(.15,.19,end);
    float size = 1.86*min(1.0,aspect/.76);
    float r = size*(1.0-.046*recess-.032*equatorBelt+.020*endCollar-.019*axialSeam);
    // Align the longitude of the open bank with the globe while its mouth
    // retracts. Banking into orbit earlier would fold opposite faces together.
    float turnIn = smoothstep(.435,.60,progress);
    float longitude = a + (.5*PI + bank)*(1.0-turnIn);
    // Flatten the two hubs: the collar stands proud of a recessed axial face.
    vec3 globe = vec3(r*equator*cos(longitude),r*equator*sin(longitude),
      sign(cos(theta))*min(r*abs(cos(theta)),size*.955)+sign(cos(theta))*size*.017*endCollar);
    globe.yz = turn(-.92*turnIn)*globe.yz;
    float clock = time*.19*(1.0-reduced);
    globe.xz = turn((orbitAngle+.16*pointer.x+.045*sin(clock))*turnIn)*globe.xz;
    globe.yz = turn((.35*sin(orbitAngle*.87)-.2+.12*pointer.y)*turnIn)*globe.yz;
    globe.xy = turn((-.28+.24*cos(orbitAngle*.7)+.035*sin(clock))*turnIn)*globe.xy;
    globe.xz = turn(-handTurn.x)*globe.xz;
    globe.yz = turn(handTurn.y)*globe.yz;
    // Turn the last instrument toward the badge. Compress the same mesh into
    // its metal blank so the silhouette survives the cut to the account face.
    float dock = smoothstep(.844,.891,progress);
    if (dock>0.0) {
      vec3 dir = normalize(globe);
      vec3 blank = sign(dir)*pow(abs(dir),vec3(.37,.37,.82));
      float width = aspect<1.0 ? min(.76*aspect,.43) : min(.44*aspect,.72);
      float halfWidth = width*globeDepth/1.93;
      blank *= vec3(halfWidth,halfWidth/1.55,size*.105);
      blank.xz = turn(-.21)*blank.xz;
      blank.xy = turn(.105)*blank.xy;
      globe = mix(globe,blank,dock);
    }
    globe.xy += focus*vec2(aspect,1.0)*globeDepth/1.93;
    globe.z -= globeDepth;
    return globe;
  }

  vec3 shape(vec2 uv) {
    float travel = 26.0*smoothstep(-.035,.414,progress);
    float bank = -.07 + .28*sin(travel*.139-.25) + .04*pointer.x;
    if (assembly>=1.0) return globeShape(uv,bank);
    vec3 channel = channelShape(uv,travel,bank);
    if (assembly<=0.0) return channel;
    return mix(channel,globeShape(uv,bank),assembly);
  }

  vec2 projectToScreen(vec3 p) {
    return p.xy*vec2(1.93/aspect,1.93)/max(.05,-p.z);
  }

  float wave(vec2 screen, vec3 impact) {
    float age = time-impact.z;
    if (age <= -.01 || age >= 2.0) return 0.0;
    vec2 delta = (screen-impact.xy)*vec2(aspect,1.0);
    float front = length(delta)-age*1.30;
    float pulse = sin(front*36.0)*exp(-front*front*70.0);
    return pulse*exp(-age*2.4)*smoothstep(-.01,.04,age)*(1.0-smoothstep(1.6,2.0,age));
  }

void main() {
  vec3 p = shape(uv);
  vec3 along = shape(uv+vec2(.00045,0.0))-p;
  vec3 across = shape(uv+vec2(0.0,.00028))-p;
  vec3 n = cross(along,across);
  surfaceNormal = n*inversesqrt(max(1e-16,dot(n,n)));
  vec2 screen = projectToScreen(p);
  echo = wave(screen,impactA)+wave(screen,impactB)+wave(screen,impactC);
  p += surfaceNormal*echo*.11;
  materialUV=uv; eyePosition=p;
  const float nearPlane=.075, farPlane=95.0;
  gl_Position = vec4(p.x*1.93/aspect,p.y*1.93,
    -(farPlane+nearPlane)/(farPlane-nearPlane)*p.z-2.0*farPlane*nearPlane/(farPlane-nearPlane),-p.z);
}`,o=`#version 300 es
precision highp float;
in vec2 materialUV;
in vec3 eyePosition, surfaceNormal;
in float echo;
out vec4 pixel;
uniform float progress, reduced, time, assembly;
${i}

float contour(float value, float width) {
  float footprint = max(.001,fwidth(value));
  float dist = abs(fract(value+.5)-.5);
  float engraved = min(width,footprint*1.05);
  return (1.0-smoothstep(max(0.0,engraved-footprint*.38),engraved+footprint*.69,dist))
       *(1.0-smoothstep(.25,.73,footprint));
}

vec3 lighting(vec3 r) {
  vec3 key = normalize(vec3(-.61,.63,.47));
  float keyCos = dot(r,key);
  float cool = dot(r,normalize(vec3(.60,.36,-.63)));
  float blade = abs(dot(r,normalize(vec3(.23,.93,-.31)))-.27);
  vec3 light = vec3(.031,.038,.041)+vec3(.052,.070,.081)*smoothstep(-.40,.80,-r.y);
  light += vec3(1.33,1.45,1.48)*smoothstep(.52,.96,keyCos);
  light += vec3(.48,.62,.71)*smoothstep(.64,.99,cool);
  light += vec3(1.06,1.18,1.09)*exp(-blade*27.0)*smoothstep(-.43,.54,-r.z);
  light += vec3(.45,.47,.40)*exp(-abs(keyCos-.69)*38.0);
  return light;
}

vec3 instrument(vec2 uv,vec3 n,vec3 view) {
  float lat = shellLatitude(uv), angle = TAU*uv.x;
  float end = min(uv.y,1.0-uv.y);
  float joint = abs(fract(lat*6.0+.5)-.5);
  float seam = 1.0-smoothstep(.038,.10,joint);
  float rim = land(joint,.105,.14,.025);
  float belt = 1.0-smoothstep(.031,.037,abs(lat-.5));
  float inlay = land(lat,.35,.369,.003)+land(lat,.631,.65,.003);
  float hub = 1.0-smoothstep(.11,.119,end);
  float collar = land(end,.118,.143,.004);
  float curvedU = uv.x+.0275*sin(TAU*lat);
  float split = contour(curvedU*4.0,.025)*smoothstep(.16,.19,end);
  // Broad ceramic panels frame a thinner titanium land and an anodised insert.
  vec3 base = mix(vec3(.17,.225,.245),vec3(.35,.415,.44),
    smoothstep(.26,.44,end));
  base = mix(base,vec3(.27,.355,.17),land(end,.195,.279,.008));
  base = mix(base,vec3(.58,.78,.12),inlay);
  base = mix(base,vec3(.065,.085,.076),max(belt,max(seam*.9,split*.74)));
  base = mix(base,vec3(.62,.69,.71),max(collar,rim*.84));
  base = mix(base,vec3(.125,.176,.20),hub);

  vec3 lightDirection = normalize(vec3(-.46,.71,.54));
  float diffuse = max(0.0,dot(n,lightDirection));
  float fresnel = pow(1.0-max(0.0,dot(n,view)),2.8);
  vec3 r = reflect(-view,n);
  float rimSky = max(0.0,dot(n,normalize(vec3(.60,.19,.34))));
  float rough = max(belt,seam);
  vec3 softMetal = base*(.20+.84*diffuse+.10*rimSky);
  vec3 rgb = softMetal + lighting(r)*(.12+.76*base)*(1.0-.72*rough)
    + vec3(.18,.22,.185)*fresnel*(.32+.68*rimSky);
  // Turned rings break up reflections at close range. All repeated details
  // are band-limited using the projected pixel footprint to avoid shimmer.
  float turning = contour(lat*342.0,.17);
  rgb *= 1.0+(.08*turning-.024)*(1.0-rough);
  float innerLip = contour(end*26.0-2.73,.036)*smoothstep(.09,.10,end)*hub;
  rgb += vec3(.47,.52,.43)*innerLip;
  float capGroove = land(end,.088,.091,.0016)*hub;
  rgb = mix(rgb,vec3(.31,.38,.40)*(.4+.6*diffuse),capGroove*.7);
  rgb *= 1.0-.32*split;
  // Sixty etched graduations straddle the central seam. Every fifth is longer.
  float fromCenter=abs(lat-.5);
  float smallTick=contour(uv.x*60.0,.12)*land(fromCenter,.020,.029,.0016);
  float largeTick=contour(uv.x*12.0,.030)*land(fromCenter,.008,.029,.0016);
  rgb=mix(rgb,vec3(.90,.96,.79)*(.52+.53*diffuse),max(smallTick,largeTick)*belt);
  // Engraved LM on both hubs. Distances are in the monogram's 36 x 21 design grid.
  vec2 cap=vec2(cos(angle),sin(angle))*sin(PI*end);
  vec2 p=cap*vec2(123.,-123.)+vec2(18.,10.5);
  float l=min(max(abs(p.x-2.5)-2.5,abs(p.y-10.5)-10.5),
              max(abs(p.x-7.)-7.,abs(p.y-18.5)-2.5));
  float wing=abs(p.x-26.);
  float uprights=max(abs(wing-7.5)-2.5,abs(p.y-10.5)-10.5);
  float notch=max(max(8.-1.6*wing-p.y,p.y-15.+1.4*wing),wing-5.);
  float glyph=min(l,min(uprights,notch));
  float edge=max(.3,max(fwidth(p.x),fwidth(p.y))*.56);
  float monogram=(1.-smoothstep(-edge,edge,glyph))*hub;
  rgb=mix(rgb,vec3(.70,.92,.23)*(.63+.50*diffuse),monogram);
  // Recessed round seats and a single milled slot at each fastening point.
  vec2 seat=vec2((fract(uv.x*8.0+.5)-.5)*.30,(end-.131)*3.14);
  float d=length(seat);
  float aa=max(.0015,fwidth(d));
  float fastener=1.0-smoothstep(.015-aa,.015+aa,d);
  float head=1.0-smoothstep(.011-aa,.011+aa,d);
  float slot=(1.0-smoothstep(.002,.002+aa,abs(seat.x+.4*seat.y)))*head;
  rgb=mix(rgb,vec3(.047,.054,.048),fastener);
  rgb=mix(rgb,vec3(.41,.43,.39)*(.48+.5*diffuse),head);
  rgb*=1.0-.72*slot;
  rgb+=vec3(.64,.94,.14)*abs(echo)*(.35+inlay);
  // The instrument and the pass share a satin finish at the handoff.
  vec3 brushedCard=vec3(.16,.215,.265)*(.77+.48*diffuse)
    + lighting(r)*vec3(.14,.17,.20)+vec3(.022)*turning;
  return mix(rgb,brushedCard,smoothstep(.85,.893,progress)*.96);
}

void main() {
  vec2 uv = materialUV;
  float a = TAU*uv.x, lat = latitude(uv), f = assembly;
  vec3 view = normalize(-eyePosition);
  vec3 n = normalize(surfaceNormal);
  if(dot(n,view)<0.0) n=-n;
  if(f>=1.0) {
    vec3 surface=instrument(uv,n,view);
    pixel=vec4(pow(1.0-exp(-max(vec3(0.0),surface)*1.42),vec3(.78)),1.0);
    return;
  }
  float fresnel = pow(1.0-max(0.0,dot(n,view)),2.35);
  float grain = .5+.5*cos(TAU*lat*13.0);
  float winding = a + 2.45*sin(uv.y*5.1-.6)+uv.y*6.4 + .32*sin(a*3.0+uv.y*3.0);
  float alloy = smoothstep(.15,.78,cos(winding));
  vec3 graphite = vec3(.17,.205,.22);
  vec3 citrine = vec3(.50,.66,.075);
  vec3 metal = mix(graphite,citrine,alloy);
  vec3 r=reflect(-view,n);
  float daylight = max(0.0,dot(n,normalize(vec3(-.45,.69,.57))));
  vec3 rgb = metal*(.14+.26*daylight+lighting(r)*(.76+.24*grain));
  rgb += vec3(.74,.84,.85)*pow(max(0.0,dot(r,normalize(vec3(-.62,.71,.32)))),20.0);
  rgb += vec3(.20,.26,.26)*fresnel*(.28+.72*daylight);

  // Fine elevation cuts and a sparse family of longitudinal traces are
  // filtered at the pixel footprint, even at the distant vanishing point.
  float cuts=contour(lat*52.0,.024);
  float major=contour(lat*13.0,.023);
  float meridian=uv.x*10.0+.46*sin(lat*TAU)+.42*uv.y;
  float traces=contour(meridian,.011)*smoothstep(.02,.15,sin(PI*uv.y));
  float marker=major*contour(meridian*8.0,.085);
  float brushed=contour(lat*260.0,.076);
  vec3 acid=vec3(.73,1.0,.072);
  rgb += mix(vec3(.064,.082,.082),vec3(.17,.23,.031),alloy)*cuts;
  rgb += mix(vec3(.15,.19,.19),.65*acid,alloy)*major;
  rgb += mix(vec3(.12,.17,.15),.53*acid,alloy)*traces+acid*marker*.52;
  rgb += mix(vec3(.035,.044,.046),vec3(.08,.10,.028),alloy)*brushed*(.3+.7*daylight);
  // A signal tracks the path of the camera and wraps into a latitude on
  // the completed globe. Its two edges occupy real material coordinates.
  float signal=fract(lat-.18-progress*1.62-(1.0-reduced)*time*.014);
  float front=(1.0-smoothstep(.0,.045,min(signal,1.0-signal)));
  rgb += acid*(front*.26*traces+front*.60*major+.54*abs(echo));
  rgb += vec3(.58,.67,.54)*echo*echo;
  float fog=exp(-max(0.0,-eyePosition.z-2.0)*.048);
  rgb *= mix(fog*fog,1.0,f);
  if(f>.42) rgb=mix(rgb,instrument(uv,n,view),smoothstep(.42,1.0,f));
  vec3 mapped=1.0-exp(-rgb*1.36);
  pixel=vec4(max(vec3(.029,.038,.033),pow(max(vec3(0.0),mapped),vec3(.83))),1.0);
}`;function s(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(t||`Could not compile the sculpture shader`)}return r}function c(e,t,n){let r=s(e,e.VERTEX_SHADER,t),i,a;try{if(i=s(e,e.FRAGMENT_SHADER,n),a=e.createProgram(),e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));return a}catch(t){throw a&&e.deleteProgram(a),t}finally{e.deleteShader(r),i&&e.deleteShader(i)}}function l(e,t,n,r){let i=new Uint16Array(t*n*6/(r*r)),a=t+1,o=0;for(let e=0;e<n;e+=r)for(let n=0;n<t;n+=r){let t=e*a+n,s=t+a*r;i[o++]=t,i[o++]=s,i[o++]=t+r,i[o++]=s,i[o++]=s+r,i[o++]=t+r}let s=e.createBuffer();return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW),{buffer:s,count:i.length}}function u(e,t,n){let r=new Float32Array((t+1)*(n+1)*2),i=0;for(let e=0;e<=n;e++)for(let a=0;a<=t;a++)r[i++]=a/t,r[i++]=e/n;let a=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW),{vertices:a,full:l(e,t,n,1),travel:l(e,t,n,2)}}var d=e=>Math.max(0,Math.min(1,e));function f(i,{onReady:s,onFrame:l,drawExhibits:f}={}){let p=window.matchMedia(`(prefers-reduced-motion: reduce)`),m=window.matchMedia(`(any-pointer:coarse)`),h=!1,g=performance.now(),_=0,v=()=>(_+(h?0:performance.now()-g))/1e3,y=[[0,0,-30],[0,0,-30],[0,0,-30]],b=[0,0],x=[0,0],S,C,w,T,E,D=!1,O=!1,k=0,A=0,j=0,M=!1,N=0,P=0,F=0,I=0,L=0,R=!1,z=0,B=-1/0,V=!1;function H(){!O&&D&&!h&&!document.hidden&&!k&&(k=requestAnimationFrame(U))}function U(t){if(k=0,O||!D||h||document.hidden||!F||!I)return;let a=v(),o=p.matches;V&&=(B=t,!1);let c=!o&&t-B<140;c?z&&!R&&(L=t-z>31?L+1:0,R=L>=3):L=0;let u=c&&(m.matches||R),d=u?w.travel:w.full,g=F/I,_=u?1:g<.85?1.45:1.35,j=Math.min(window.devicePixelRatio||1,_),U=Math.max(1,Math.round(F*j)),W=Math.max(1,Math.round(I*j));(U!==i.width||W!==i.height)&&(i.width=U,i.height=W,S.viewport(0,0,U,W));let G=z?Math.min(.09,(t-z)/1e3):.016,K=o?1:1-Math.exp(-G*7);b[0]+=(x[0]-b[0])*K,b[1]+=(x[1]-b[1])*K;let q=n(A),J=o?0:(1-q)*Math.sin(a*.46),Y=r(A,g,b[0],J),{assembly:X,orbit:Z,distance:Q,centerX:$,centerY:ee}=Y;S.depthMask(!0),S.clear(S.COLOR_BUFFER_BIT|S.DEPTH_BUFFER_BIT),S.useProgram(C),S.bindVertexArray(T),S.bindBuffer(S.ELEMENT_ARRAY_BUFFER,d.buffer),S.uniform1f(E.progress,A),S.uniform1f(E.assembly,X),S.uniform1f(E.time,a),S.uniform1f(E.aspect,g),S.uniform1f(E.reduced,+!!o),S.uniform1f(E.orbitAngle,Z),S.uniform2f(E.handTurn,e(N,q),P*q),S.uniform1f(E.globeDepth,Q),S.uniform2f(E.pointer,b[0],b[1]),S.uniform2f(E.focus,$*2-1,1-ee*2),S.uniform3fv(E.impactA,y[0]),S.uniform3fv(E.impactB,y[1]),S.uniform3fv(E.impactC,y[2]),S.drawElements(S.TRIANGLES,d.count,S.UNSIGNED_SHORT,0),M||(M=!0,s?.(!0)),f?.(S,Y),l?.(Y),z=t,o||H()}function W(){w&&(S.deleteBuffer(w.vertices),S.deleteBuffer(w.full.buffer),S.deleteBuffer(w.travel.buffer)),T&&S.deleteVertexArray(T),C&&S.deleteProgram(C),w=null,T=null,C=null}function G(){try{if(S=t(i),!S)throw Error(`WebGL unavailable`);C=c(S,a,o),S.useProgram(C),T=S.createVertexArray(),S.bindVertexArray(T),w=u(S,96,340);let e=S.getAttribLocation(C,`uv`);S.enableVertexAttribArray(e),S.vertexAttribPointer(e,2,S.FLOAT,!1,0,0),E=Object.fromEntries([`aspect`,`time`,`progress`,`pointer`,`focus`,`reduced`,`assembly`,`orbitAngle`,`globeDepth`,`handTurn`,`impactA`,`impactB`,`impactC`].map(e=>[e,S.getUniformLocation(C,e)])),S.enable(S.DEPTH_TEST),S.depthFunc(S.LESS),S.disable(S.BLEND),S.disable(S.CULL_FACE),S.clearColor(0,0,0,0),D=!0,M=!1,H()}catch{D=!1,S&&W(),s?.(!1)}}function K(e){e.preventDefault(),D=!1,M=!1,cancelAnimationFrame(k),k=0,w=null,T=null,C=null,s?.(!1)}function q(){z=0,H()}let J=new ResizeObserver(([e])=>{F=e.contentRect.width,I=e.contentRect.height,q()});return J.observe(i),p.addEventListener(`change`,q),document.addEventListener(`visibilitychange`,q),i.addEventListener(`webglcontextlost`,K),i.addEventListener(`webglcontextrestored`,G),G(),{setPaused(e){if(O||h===e)return;let t=performance.now();e?(_+=t-g,h=!0,cancelAnimationFrame(k),k=0):(g=t,h=!1,q())},setProgress(e){if(!Number.isFinite(e))return;let t=d(e);Math.abs(t-A)>25e-5&&(V=!0),A=t,H()},setSphereRotation(e,t){!Number.isFinite(e)||!Number.isFinite(t)||(Math.abs(e-N)+Math.abs(t-P)>.008&&(V=!0),N=e,P=t,H())},pulse(e,t){p.matches||(y[j]=[d(e)*2-1,1-d(t)*2,v()],j=(j+1)%y.length,H())},setPointer(e,t){x[0]=p.matches?0:d(e)*2-1,x[1]=p.matches?0:1-d(t)*2,H()},dispose(){O||(O=!0,D=!1,cancelAnimationFrame(k),J.disconnect(),p.removeEventListener(`change`,q),document.removeEventListener(`visibilitychange`,q),i.removeEventListener(`webglcontextlost`,K),i.removeEventListener(`webglcontextrestored`,G),S&&W())}}}export{f as mountSculpture,r as sculptureFrame};