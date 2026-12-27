import React from 'react';
import {useEntered,mixc} from '../core/motion.js';
/** Thin progress bar with a glowing fill that eases in. indeterminate = sweeping segment. */
export function ProgressBar({value=0,max=100,tone='blue',indeterminate=false,label,showValue=false,size='sm',style}){
  const pct=Math.max(0,Math.min(100,value/max*100));const h=size==='md'?6:4;const c=`var(--${tone}-400)`;
  const [on]=useEntered('pb');
  return <div style={{display:'flex',flexDirection:'column',gap:6,minWidth:0,...style}}>
    {(label||showValue)&&<div style={{display:'flex',alignItems:'baseline',gap:8,fontSize:12}}>
      <span style={{color:'var(--text-secondary)',flex:1,minWidth:0}}>{label}</span>
      {showValue&&!indeterminate&&<span style={{fontFamily:'var(--font-mono)',fontSize:11,color:c,fontVariantNumeric:'tabular-nums'}}>{Math.round(pct)}%</span>}
    </div>}
    <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={indeterminate?undefined:Math.round(pct)} style={{position:'relative',height:h,borderRadius:9999,background:'var(--bg-card-hover)',overflow:'hidden'}}>
      <div style={{position:'absolute',top:0,bottom:0,left:0,borderRadius:9999,background:c,boxShadow:`0 0 10px ${mixc(tone+'-400',55)}`,width:indeterminate?'38%':`${on?pct:0}%`,transition:'width .7s var(--ease-out-expo)',animation:indeterminate?'progress-indet 1.5s var(--ease-out-expo) infinite':'none'}}></div>
    </div>
  </div>;
}
