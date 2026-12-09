/* CutGuild · flowing deep-coffee liquid metal.
   One full-screen WebGL plane, no libraries. Falls back to the CSS metal if unavailable. */
(() => {
  const canvas = document.querySelector("canvas.liquid-metal");
  const fallback = () => {
    document.documentElement.classList.remove("liquid-ready");
    document.documentElement.classList.add("liquid-fallback");
  };
  if (!canvas) { fallback(); return; }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) { fallback(); return; }

  const vs = `attribute vec2 a; void main(){ gl_Position=vec4(a,0.0,1.0); }`;
  const fs = `precision highp float;
    uniform vec2 uRes;
    uniform float uTime;
    float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
    float noise(vec2 p){
      vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
    }
    float fbm(vec2 p){
      float v=0.0, a=0.5;
      mat2 m=mat2(1.62,1.18,-1.18,1.62);
      for(int i=0;i<4;i++){ v+=a*noise(p); p=m*p; a*=0.5; }
      return v;
    }
    float field(vec2 p, float t){
      vec2 q=vec2(fbm(p+t*0.11),fbm(p+vec2(5.2,1.3)-t*0.09));
      vec2 r=vec2(fbm(p+2.6*q+vec2(1.7,9.2)+t*0.07),
                  fbm(p+2.6*q+vec2(8.3,2.8)-t*0.06));
      return fbm(p+2.9*r);
    }
    void main(){
      vec2 p=(gl_FragCoord.xy-0.5*uRes)/uRes.y*0.62;
      float t=uTime*0.080;
      float e=0.0045;
      float h=field(p,t);
      float hx=field(p+vec2(e,0.0),t);
      float hy=field(p+vec2(0.0,e),t);
      vec3 n=normalize(vec3((h-hx)*8.0,(h-hy)*8.0,0.135));
      // Two opposing lights keep the reflection lively but remove a global
      // left-to-right lighting bias. No screen-space view vignette.
      vec3 L1=normalize(vec3(-0.38,0.62,0.58));
      vec3 L2=normalize(vec3(0.38,-0.62,0.58));
      vec3 V=vec3(0.0,0.0,1.0);
      vec3 H1=normalize(L1+V);
      vec3 H2=normalize(L2+V);
      float spec=pow(max(dot(n,H1),0.0),34.0)*0.48+pow(max(dot(n,H2),0.0),34.0)*0.48;
      float sharp=pow(max(dot(n,H1),0.0),95.0)*0.5+pow(max(dot(n,H2),0.0),95.0)*0.5;
      float fres=pow(1.0-max(dot(n,V),0.0),3.4);
      float ridge=smoothstep(0.18,0.58,h);
      float flow=smoothstep(0.34,0.70,field(p*1.25+vec2(t*0.30,-t*0.22),t));
      float veins=abs(h-hx)+abs(h-hy);
      // Champagne metal: keep the warm hue but pull the yellow/orange gain
      // toward the app's #F0B55F accent instead of bright brass.
      vec3 deep=vec3(0.018,0.010,0.005);
      vec3 coffee=vec3(0.106,0.050,0.025);
      vec3 bronze=vec3(0.262,0.144,0.057);
      vec3 gold=vec3(0.948,0.625,0.250);
      // Keep the champagne highlights, but give the metal a visible middle
      // tone: h drives the body, ridge drives the broad rolled edge.
      vec3 col=deep + coffee*(0.62 + 0.30*h) + bronze*(0.025 + 0.065*ridge);
      col += bronze*flow*0.012;
      col += gold*spec*0.13;
      col += gold*sharp*0.44;
      col += gold*fres*0.015;
      col += bronze*veins*0.055;
      col*=1.07;
      // Compress only the luminance range slightly, preserving hue/saturation.
      float baseLuma=dot(col,vec3(0.2126,0.7152,0.0722));
      float compressed=0.020+(baseLuma-0.020)*0.90;
      col*=compressed/max(baseLuma,0.0001);
      float luma=dot(col,vec3(0.2126,0.7152,0.0722));
      col=mix(vec3(luma),col,0.66);
      col=pow(max(col,vec3(0.0)),vec3(1.00));
      gl_FragColor=vec4(col,1.0);
    }`;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
    return s;
  }
  const v = compile(gl.VERTEX_SHADER, vs);
  const f = compile(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");

  const levels = [1.0, 1.15, 1.3, 1.5];
  const maxPixels = 3_200_000;
  const still = reduce || (navigator.connection && navigator.connection.saveData === true);
  let level = still ? levels.length - 1 : 0;
  let ceiling = levels.length - 1;
  let raf = 0;
  let started = performance.now();
  let pausedTotal = 0;
  let pauseStarted = 0;
  let lastFrame = 0;
  let samples = [];
  let settle = 45;
  let slowWindows = 0;
  let stopped = false;

  function pixelRatio(cssW, cssH) {
    const area = Math.max(1, cssW * cssH);
    const areaCap = Math.sqrt(maxPixels / area);
    return Math.max(0.75, Math.min(levels[level], window.devicePixelRatio || 1, areaCap, 1.5));
  }

  function stopMotion() {
    stopped = true;
    cancelAnimationFrame(raf);
    raf = 0;
    document.documentElement.classList.remove("liquid-ready");
  }

  function tune() {
    if (!samples.length) return;
    const sorted = samples.slice().sort((a, b) => a - b);
    const p75 = sorted[Math.floor(sorted.length * 0.75)];
    samples = [];
    if (p75 <= 20 && level < ceiling) {
      level++;
      settle = 45;
      slowWindows = 0;
      lastFrame = 0;
    } else if (p75 >= 30) {
      if (level > 0) {
        level--;
        ceiling = level;
        settle = 45;
        lastFrame = 0;
      } else if (++slowWindows >= 2) {
        stopMotion();
      }
    } else {
      slowWindows = 0;
    }
  }

  function draw(now) {
    if (stopped) return;
    const cssW = Math.max(1, canvas.clientWidth);
    const cssH = Math.max(1, canvas.clientHeight);
    const dpr = pixelRatio(cssW, cssH);
    const w = Math.max(1, Math.floor(cssW * dpr));
    const h = Math.max(1, Math.floor(cssH * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uRes, w, h);
    const elapsed = still ? 12.0 : Math.max(0, now - started - pausedTotal) / 1000.0;
    gl.uniform1f(uTime, elapsed);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (still) return;
    if (lastFrame) {
      if (settle > 0) settle--;
      else {
        samples.push(now - lastFrame);
        if (samples.length >= 45) tune();
      }
    }
    lastFrame = now;
    raf = requestAnimationFrame(draw);
  }

  draw(started);
  document.documentElement.classList.add("liquid-ready");
  canvas.addEventListener("webglcontextlost", e => {
    e.preventDefault();
    stopMotion();
    fallback();
  });
  document.addEventListener("visibilitychange", () => {
    if (still) return;
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      pauseStarted = performance.now();
    } else if (!raf && !stopped) {
      if (pauseStarted) {
        pausedTotal += performance.now() - pauseStarted;
        pauseStarted = 0;
      }
      lastFrame = 0;
      raf = requestAnimationFrame(draw);
    }
  });

})();
