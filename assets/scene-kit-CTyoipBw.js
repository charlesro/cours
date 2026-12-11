import{r as L,Y as A,m as b,aJ as G,n as F,j as c,p as T,o as v,e as H,B as k,F as _}from"./index-Xs0GiU8i.js";import{L as O}from"./Line-DtBxn71S.js";import{f as I,n as B}from"./Surface3D-CCorlaPp.js";const p=["#1e1b4b","#1d4ed8","#06b6d4","#34d399","#facc15","#f97316","#be123c"],R=e=>{const o=new v(e);return`vec3(${o.r.toFixed(4)}, ${o.g.toFixed(4)}, ${o.b.toFixed(4)})`},W=`
vec3 tp5Palette(float t) {
  t = clamp(t, 0.0, 1.0) * ${p.length-1}.0;
  vec3 c[${p.length}] = vec3[${p.length}](${p.map(R).join(", ")});
  int i = int(min(floor(t), ${p.length-2}.0));
  return mix(c[i], c[i + 1], smoothstep(0.0, 1.0, t - float(i)));
}
/* 1 on a contour line, 0 between them; the line keeps a constant width on screen */
float tp5Contour(float s, float width) {
  float d = abs(fract(s - 0.5) - 0.5) / max(fwidth(s), 1e-5);
  return 1.0 - smoothstep(0.0, width, d);
}
`,S=p.map(e=>new v(e)),z=new v(1,1,1);function q(e,o=.28){const t=Math.min(1,Math.max(0,e))*(p.length-1),n=Math.min(Math.floor(t),p.length-2),i=t-n,a=S[n].clone().lerp(S[n+1],i*i*(3-2*i)).lerp(z,o),r={r:0,g:0,b:0};return a.getRGB(r,H),[r.r*255,r.g*255,r.b*255]}function $(e,o,t){return e.onBeforeCompile=n=>{Object.assign(n.uniforms,o),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying float vH;
${t?"attribute float aH;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH = ${t?"aH":"position.y"};`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;
uniform float uMin;
uniform float uMax;
uniform float uLines;
uniform float uLevel;
uniform float uInk;
uniform float uInkW;
uniform float uLighten;
${W}`).replace("#include <color_fragment>",`#include <color_fragment>
        float t = (vH - uMin) / max(uMax - uMin, 1e-6);
        vec3 col = tp5Palette(t)${t?"":" * 0.92"};
        ${t?"col = mix(col, vec3(1.0), 0.28);":"col = mix(col, vec3(1.0), uLighten);"}
        float s = t * uLines;
        col = mix(col, vec3(0.06, 0.06, 0.16), ${t?"tp5Contour(s, 1.1) * 0.5":"tp5Contour(s, uInkW) * uInk"});
        float level = 1.0 - smoothstep(0.0, 2.6, abs(t - uLevel) / max(fwidth(t), 1e-6));
        col = mix(col, vec3(1.0), level * 0.95);
        diffuseColor.rgb = col;`)},e.customProgramCacheKey=()=>`tp5-contour-${t}`,e}function*Y(e,o,t,n,i=(x,h,u)=>[x,u,h],a=40,r=128){const x=[...i(o,t,e(o,t))],h=[];for(let s=1;s<=a;s++){yield;const d=n*s/a;for(let f=0;f<r;f++){const l=2*Math.PI*f/r,m=o+d*Math.cos(l),M=t+d*Math.sin(l);x.push(...i(m,M,e(m,M)))}}for(let s=0;s<r;s++)h.push(0,1+s,1+(s+1)%r);for(let s=1;s<a;s++){s%16===0&&(yield);const d=1+(s-1)*r,f=1+s*r;for(let l=0;l<r;l++){const m=(l+1)%r;h.push(d+l,f+l,d+m,d+m,f+l,f+m)}}yield;const u=new k;return u.setAttribute("position",new _(x,3)),u.setIndex(h),yield*B(u),u}function Q(e,o,t,n,i,a,r){return I(Y(e,o,t,n,i,a,r))}function g(e){e.computeBoundingBox();const o=e.boundingBox;return[o.min.y,o.max.y]}function D(e,o=.35){const[,t]=g(e);return-(w(e,o)+t)/2}function w(e,o=.35){const[t,n]=g(e);return t-o*Math.max(n-t,.5)}function*E(e,o=.35){const t=e.clone(),n=t.getAttribute("position"),i=new Float32Array(n.count),a=w(e,o);for(let r=0;r<n.count;r++)r%8192===0&&(yield),i[r]=n.getY(r),n.setY(r,a);return t.setAttribute("aH",new T(i,1)),yield*B(t),t}function*U(e,o=.35){const t=yield*e,n=w(t,o),i=D(t,o),a=yield*E(t,o);return{geo:t,floorGeo:a,floorY:n,lift:i}}function J(){return c.jsx("directionalLight",{position:[-5,4,-6],intensity:.6,color:"#c4b5fd"})}function X({geo:e,floorGeo:o,lines:t=14,floor:n=!0,gap:i=.35,sweep:a=!0,range:r,ink:x=.38,inkWidth:h=1.1,lighten:u=0,surface:s=!0}){const{surfMat:d,floorMat:f,u:l}=L.useMemo(()=>{const[M,y]=r??g(e),j={uMin:{value:M},uMax:{value:y},uLines:{value:t},uLevel:{value:-1},uInk:{value:x},uInkW:{value:h},uLighten:{value:u}},P=$(new A({roughness:.55,clearcoat:.35,clearcoatRoughness:.45,sheen:.4,side:b}),j,!1),C=$(new G({transparent:!0,opacity:.9,side:b,depthWrite:!1}),j,!0);return{surfMat:P,floorMat:C,u:j}},[e,t,x,h,u]);L.useEffect(()=>{r&&(l.uMin.value=r[0],l.uMax.value=r[1])},[l,r?.[0],r?.[1]]);const m=L.useMemo(()=>n?o??I(E(e,i)):null,[n,o,e,i]);return F(({clock:M})=>{if(!a)return;const y=.5-.5*Math.cos(M.elapsedTime*2*Math.PI/14);l.uLevel.value=-.04+1.08*y}),c.jsxs(c.Fragment,{children:[c.jsx(J,{}),s&&c.jsx("mesh",{geometry:e,material:d}),m&&c.jsx("mesh",{geometry:m,material:f,renderOrder:-1})]})}const Z="#7c3aed";function tt({position:e,floorY:o,color:t}){const[n,i,a]=e;return c.jsxs(c.Fragment,{children:[c.jsx(O,{points:[[n,i,a],[n,o,a]],color:t,lineWidth:2.2,dashed:!0,dashSize:.12,gapSize:.08}),c.jsxs("mesh",{position:[n,o+.002,a],rotation:[-Math.PI/2,0,0],children:[c.jsx("ringGeometry",{args:[.1,.17,40]}),c.jsx("meshBasicMaterial",{color:t,side:b})]}),c.jsxs("mesh",{position:[n,o+.001,a],rotation:[-Math.PI/2,0,0],children:[c.jsx("circleGeometry",{args:[.1,40]}),c.jsx("meshBasicMaterial",{color:"#ffffff",side:b})]})]})}new v("#7dd3fc");new v("#fbbf24");new v("#f472b6");export{tt as C,X as E,W as P,J as a,q as b,Z as c,Y as d,Q as e,w as f,U as p};
