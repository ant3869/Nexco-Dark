import React from 'react';
import {Icon} from '../core/Icon.jsx';
import {mixc} from '../core/motion.js';
/** 16px rounded checkbox; checked = tinted glow fill with a bright -400 check. */
export function Checkbox({checked=false,onChange,label,tone='blue',indeterminate=false,disabled=false,style}){
  const on=checked||indeterminate;
  return <label style={{position:'relative',display:'inline-flex',alignItems:'center',gap:8,cursor:disabled?'default':'pointer',opacity:disabled?.4:1,fontSize:13,color:'var(--text-secondary)',userSelect:'none',...style}}>
    <input type="checkbox" checked={checked} disabled={disabled} onChange={e=>onChange&&onChange(e.target.checked)} style={{position:'absolute',opacity:0,width:0,height:0}}/>
    <span style={{width:16,height:16,flexShrink:0,borderRadius:4,border:'1px solid',display:'flex',alignItems:'center',justifyContent:'center',background:on?mixc(tone+'-500',15):'var(--bg-base)',borderColor:on?mixc(tone+'-500',50):'var(--border)',color:`var(--${tone}-400)`,transition:'background-color 150ms, border-color 150ms'}}>{on&&<Icon name={indeterminate?'Minus':'Check'} size={11} strokeWidth={3}/>}</span>
    {label&&<span>{label}</span>}
  </label>;
}
