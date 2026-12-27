import React from 'react';
import {mixc} from '../core/motion.js';
/** Toggle switch. On = tinted track with a glowing -400 knob. Optional label + description. */
export function Switch({checked=false,onChange,label,description,tone='green',size='md',disabled=false,style}){
  const W=size==='sm'?26:32,H=size==='sm'?16:18,K=H-6;
  return <label style={{display:'inline-flex',alignItems:description?'flex-start':'center',gap:10,cursor:disabled?'default':'pointer',opacity:disabled?.4:1,userSelect:'none',...style}}>
    <button type="button" role="switch" aria-checked={checked} disabled={disabled} onClick={()=>onChange&&onChange(!checked)} style={{position:'relative',width:W,height:H,flexShrink:0,padding:0,marginTop:description?1:0,borderRadius:9999,border:'1px solid',cursor:'inherit',background:checked?mixc(tone+'-500',22):'var(--bg-card-hover)',borderColor:checked?mixc(tone+'-500',50):'var(--border)',transition:'background-color 150ms, border-color 150ms'}}>
      <span style={{position:'absolute',top:2,left:2,width:K,height:K,borderRadius:9999,background:checked?`var(--${tone}-400)`:'var(--zinc-500)',boxShadow:checked?`0 0 8px ${mixc(tone+'-400',60)}`:'none',transform:`translateX(${checked?W-K-6:0}px)`,transition:'transform 220ms var(--ease-out-expo), background-color 150ms'}}></span>
    </button>
    {(label||description)&&<span style={{display:'flex',flexDirection:'column',gap:2,minWidth:0}}>
      {label&&<span style={{fontSize:13,color:'var(--text-primary)'}}>{label}</span>}
      {description&&<span style={{fontSize:12,color:'var(--text-secondary)',lineHeight:1.5}}>{description}</span>}
    </span>}
  </label>;
}
