import React from 'react';
const q=()=>typeof window!=='undefined'&&window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
/** true when the OS asks for reduced motion; JS-driven animations should skip to their end state. */
export function useReducedMotion(){
  const [r,setR]=React.useState(()=>{const m=q();return m?m.matches:false});
  React.useEffect(()=>{const m=q();if(!m)return;const f=e=>setR(e.matches);m.addEventListener('change',f);return()=>m.removeEventListener('change',f)},[]);
  return r;
}
/** false on first paint, true two frames later (or immediately under reduced motion) — drives draw-in transitions. Re-arms when key changes. */
export function useEntered(key){
  const rm=useReducedMotion();const [on,setOn]=React.useState(rm);
  React.useEffect(()=>{if(rm){setOn(true);return}setOn(false);let b;const a=requestAnimationFrame(()=>{b=requestAnimationFrame(()=>setOn(true))});return()=>{cancelAnimationFrame(a);cancelAnimationFrame(b)}},[key,rm]);
  return [on,rm];
}
/** Tracks an element's content width. */
export function useWidth(initial=600){
  const ref=React.useRef(null);const [w,setW]=React.useState(initial);
  React.useEffect(()=>{const el=ref.current;if(!el||typeof ResizeObserver==='undefined')return;const ro=new ResizeObserver(e=>setW(Math.max(60,Math.floor(e[0].contentRect.width))));ro.observe(el);return()=>ro.disconnect()},[]);
  return [ref,w];
}
export const mixc=(v,p)=>`color-mix(in srgb, var(--${v}) ${p}%, transparent)`;
