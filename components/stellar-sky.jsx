'use client';
import { useEffect, useRef } from 'react';

/**
 * The home hero's sky for the club theme, Stellar Pursuit: one WebGL fragment shader, no libraries.
 * - On arrival: a hyperspace jump (stars streak past), easing into deep space.
 * - Then: a drifting amber and plum nebula, star layers in parallax, the star being pursued (upper right)
 *   with a flare, and shooting stars.
 * - The cursor bends space around it like a gravity lens; scrolling pushes the ship forward again.
 * Pauses when off screen or in a background tab, lowers its own resolution on slow devices, draws a single
 * still frame for reduced motion, and leaves the CSS night-sky gradient in place if WebGL is missing.
 */

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FRAG = `
precision highp float;
uniform vec2 R;      // canvas size in pixels
uniform float T;     // seconds
uniform vec2 M;      // pointer, in the same units as uv
uniform float L;     // lens strength 0..1 (pointer over the hero)
uniform float W;     // warp 0..1 (arrival jump + scroll)

float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n));}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);
  for(int i=0;i<5;i++){v+=a*noise(p);p=r*p*2.03+11.7;a*=.5;}return v;}

vec3 nebula(vec2 uv,float t){
  vec2 q=uv*1.5+vec2(t*.012,-t*.006);
  vec2 w=vec2(fbm(q+t*.03),fbm(q+vec2(5.2,1.3)-t*.025));
  float n=fbm(q+2.4*w);
  float m=fbm(q*2.1+w*3.1+1.7);
  vec3 c=mix(vec3(.012,.01,.03),vec3(.16,.05,.15),smoothstep(.32,.75,n));
  c=mix(c,vec3(.95,.55,.24),smoothstep(.5,.95,n*m*1.7)*.85);
  c+=vec3(1.,.9,.74)*pow(smoothstep(.55,1.,m*n*1.5),3.)*.55;
  c*=.45+.75*smoothstep(.18,.72,fbm(q*3.3-w*1.4));          // dust lanes
  return c*(1.-.55*smoothstep(.2,-.9,uv.x));                  // darker on the left, behind the headline
}

vec3 stars(vec2 uv,float t,float warp){
  vec3 col=vec3(0.);
  for(int k=0;k<6;k++){
    float i=float(k)/6.;
    float z=fract(i+t*(.025+warp*.55));
    float sc=mix(30.,.7,z);
    float fade=smoothstep(0.,.4,z)*smoothstep(1.,.82,z);
    vec2 off=vec2(i*453.2)+M*z*1.4;
    vec2 p=uv*sc+off;
    vec2 id=floor(p),f=fract(p)-.5;
    float n=h21(id+7.1);
    if(n<.45)continue;
    vec2 o=(h22(id)-.5)*.7;
    vec2 d=f-o;
    vec2 dir=normalize((id+.5+o-off)/sc+1e-4);  // outward from the centre: the streaks burst toward you
    float len=1.+warp*(3.+z*20.);
    vec2 ds=vec2(dot(d,dir)/len,dot(d,vec2(-dir.y,dir.x)));
    float r=length(ds);
    // fade out before the cell's edge, or each star's glow is clipped into a visible square
    float edge=smoothstep(0.,.16,min(.5-abs(f.x),.5-abs(f.y)));
    float s=(smoothstep(.05,0.,r)+max(0.,.0009/(r*r+.002)-.0036))*edge;
    float tw=.75+.25*sin(t*(1.5+n*4.)+n*40.);
    vec3 tint=mix(vec3(1.,.86,.7),vec3(.82,.88,1.),h21(id+3.3));
    col+=tint*s*fade*tw*(.4+n);
  }
  return col;
}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;
  float a=R.x/R.y;

  // gravity lens around the pointer
  vec2 dm=uv-M; float lm=length(dm);
  uv+=dm/(lm+1e-4)*(.018/(lm+.07))*L;

  float t=T;
  vec3 col=nebula(uv*(1.-W*.15),t)*(1.-W*.55);
  col+=stars(uv,t,W);

  // the star being pursued
  vec2 P=vec2(a*.24,.17);
  vec2 d=uv-P; float r=length(d);
  float grow=1.-W;
  float pulse=.88+.12*sin(t*1.6)+.05*sin(t*7.3);
  float core=.0016/(r*r+.00035);
  float flare=.0022/(abs(d.y)+.0022)*exp(-abs(d.x)*2.2)*.55;
  float spikes=pow(max(0.,cos(atan(d.y,d.x)*4.+t*.08)),40.)*.012/(r+.015);
  float halo=.05*exp(-r*5.5);
  col+=vec3(1.,.88,.7)*(core+flare+spikes+halo)*pulse*mix(.15,1.,grow*grow);

  // shooting stars
  for(int k=0;k<2;k++){
    float per=4.2+float(k)*2.9;
    float st=floor((t+float(k)*1.7)/per), ft=fract((t+float(k)*1.7)/per);
    if(ft<.5){
      vec2 s0=(h22(vec2(st,float(k)+1.))-vec2(.1,-.2))*vec2(a,.8)*.9;
      vec2 sd=normalize(vec2(-1.,-.5)+(h22(vec2(st,9.))-.5)*.5);
      vec2 head=s0+sd*ft*1.7;
      vec2 pa=uv-(head-sd*.3);
      float hh=clamp(dot(pa,sd)/.3,0.,1.);
      float dd=length(pa-sd*.3*hh);
      col+=vec3(1.,.9,.78)*(smoothstep(.0035,0.,dd)+.00006/(dd*dd+.0002))*hh*hh*smoothstep(0.,.05,ft)*smoothstep(.5,.3,ft);
    }
  }

  // the jump: a bright throat at the centre while warping
  col+=vec3(.9,.82,1.)*W*W*.22/(length(uv)+.18);
  // a faint Einstein ring where the pointer bends the light
  col+=vec3(1.,.82,.6)*L*.012/(abs(lm-.09)+.012)*smoothstep(.3,.0,lm)*.35;

  col*=1.-.6*dot(uv*.8,uv*.8);                  // vignette
  col=1.-exp(-col*1.25);                        // soft tone map
  col=pow(col,vec3(.95,1.,1.08));               // warm grade
  col+=(h21(gl_FragCoord.xy+fract(t*7.)*91.)-.5)*.035;  // film grain
  gl_FragColor=vec4(col,1.);
}`;

export default function StellarSky() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return undefined; // the CSS gradient behind stays

    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return undefined;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['R', 'T', 'M', 'L', 'W'].map((k) => [k, gl.getUniformLocation(prog, k)]));

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let quality = Math.min(devicePixelRatio || 1, 1.5) * (innerWidth < 700 ? .75 : 1);
    const size = () => {
      const w = Math.round(canvas.clientWidth * quality), h = Math.round(canvas.clientHeight * quality);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    };

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, lens: 0, on: false };
    const hero = canvas.parentElement;
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left - r.width / 2) / r.height;
      pointer.ty = -(e.clientY - r.top - r.height / 2) / r.height;
      pointer.on = e.pointerType !== 'touch';
    };
    const leave = () => { pointer.on = false; };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);

    let raf = 0, visible = true, start = performance.now(), last = start, slow = 0, frames = 0;
    const draw = (now) => {
      size();
      const t = still ? 40 : (now - start) / 1000;
      const arrive = still ? 0 : (1 - Math.min(1, t / 2.6)) ** 2.2;
      const scroll = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight));
      pointer.x += (pointer.tx - pointer.x) * .06;
      pointer.y += (pointer.ty - pointer.y) * .06;
      pointer.lens += ((pointer.on ? 1 : 0) - pointer.lens) * .05;
      gl.uniform2f(u.R, canvas.width, canvas.height);
      gl.uniform1f(u.T, t + 30); // start mid-drift so the nebula is already formed
      gl.uniform2f(u.M, pointer.x, pointer.y);
      gl.uniform1f(u.L, pointer.lens);
      gl.uniform1f(u.W, Math.min(1, arrive + scroll * .45));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // A slow device gets fewer pixels rather than a stuttering sky.
      if (++frames > 20 && now - last > 26) slow++; else slow = Math.max(0, slow - 1);
      if (slow > 25 && quality > .5) { quality *= .8; slow = 0; }
      last = now;
    };
    const loop = (now) => { draw(now); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const resume = () => { if (!raf && visible && !document.hidden && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); });
    io.observe(canvas);
    document.addEventListener('visibilitychange', resume);
    const ro = new ResizeObserver(() => { if (still) draw(performance.now()); });
    ro.observe(canvas);
    if (still) draw(performance.now()); else raf = requestAnimationFrame(loop);
    canvas.dataset.ready = '';

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', resume);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={ref} className="hero__sky" aria-hidden="true" />;
}
