"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[1728],{71728:(e,r,t)=>{t.r(r),t.d(r,{default:()=>l,libs:()=>o});let o=[],i=`
  attribute vec2 pos;

  void main() {
    gl_Position = vec4(pos, 0.0, 1.0);
  }
`,a=`
  precision highp float;

  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_speed;

  void main() {
    vec2 FC = gl_FragCoord.xy;
    float t = u_time * u_speed;
    vec2 r = u_res;
    vec2 p = (FC * 2.0 - r) / r.y;

    vec3 c = vec3(0.0);

    for (float i = 0.0; i < 42.0; i++) {
      float a = i / 1.5 + t * 0.5;
      vec2 q = p;
      q.x = q.x + sin(q.y * 19.0 + t * 2.0 + i) *
        29.0 * smoothstep(0.0, -2.0, q.y);

      float d = length(q - vec2(cos(a), sin(a)) *
        (0.4 * smoothstep(0.0, 0.5, -q.y)));

      c = c + vec3(0.34, 0.30, 0.24) * (0.015 / d);
    }

    vec3 col = c * c + 0.05;
    gl_FragColor = vec4(col, 1.0);
  }
`,n=(e,r,t)=>{let o=e.createShader(t);if(o)return(e.shaderSource(o,r),e.compileShader(o),e.getShaderParameter(o,e.COMPILE_STATUS))?o:void e.deleteShader(o)},l=(e,r,t)=>{if(!e)return;e.querySelector(":scope > canvas")?.remove();let o=document.createElement("canvas"),l=o.getContext("webgl",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!l)return void t?.();let d=(e=>{let r=n(e,i,e.VERTEX_SHADER),t=n(e,a,e.FRAGMENT_SHADER);if(!r||!t)return;let o=e.createProgram();if(o)return(e.attachShader(o,r),e.attachShader(o,t),e.bindAttribLocation(o,0,"pos"),e.linkProgram(o),e.deleteShader(r),e.deleteShader(t),e.getProgramParameter(o,e.LINK_STATUS))?o:void e.deleteProgram(o)})(l);if(!d)return void t?.();let c=l.createBuffer();if(!c){l.deleteProgram(d),t?.();return}let s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f={resolution:l.getUniformLocation(d,"u_res"),speed:l.getUniformLocation(d,"u_speed"),time:l.getUniformLocation(d,"u_time")},m=0,u=performance.now();o.style.height="100%",o.style.inset="0",o.style.position="absolute",o.style.width="100%",o.style.zIndex="-1",e.prepend(o),l.useProgram(d),l.bindBuffer(l.ARRAY_BUFFER,c),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),l.STATIC_DRAW),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,2,l.FLOAT,!1,0,0),l.uniform1f(f.speed,s?.12:.68);let h=()=>{let e=Math.min(window.devicePixelRatio||1,2),r=Math.floor(window.innerWidth*e),t=Math.floor(window.innerHeight*e);o.width=r,o.height=t,l.viewport(0,0,r,t),l.uniform2f(f.resolution,r,t)},p=()=>{let e=s?0:(performance.now()-u)*.001;l.uniform1f(f.time,e),l.drawArrays(l.TRIANGLES,0,3),s||(m=window.requestAnimationFrame(p))};window.WallpaperDestroy=()=>{m&&window.cancelAnimationFrame(m),window.removeEventListener("resize",h),l.deleteBuffer(c),l.deleteProgram(d),o.remove(),window.WallpaperDestroy=void 0},h(),p(),u=performance.now(),window.addEventListener("resize",h,{passive:!0})}}}]);