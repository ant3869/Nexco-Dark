import React from 'react';
import {Icon} from '../core/Icon.jsx';
export function Input({value,onChange,placeholder,icon=null,size='md',style,inputStyle}){
  const [f,setF]=React.useState(false);
  const p=size==='lg'?'11px 16px':size==='sm'?'6px 12px':'8px 12px';
  return <label style={{display:'flex',alignItems:'center',gap:8,padding:p,borderRadius:8,border:'1px solid',borderColor:f?'color-mix(in srgb, var(--blue-500) 60%, transparent)':'var(--border)',background:'var(--bg-base)',transition:'border-color 150ms',...style}}>
    {icon&&<span style={{color:'var(--text-muted)',display:'flex'}}>{typeof icon==='string'?<Icon name={icon} size={14}/>:icon}</span>}
    <input value={value} onChange={e=>onChange&&onChange(e.target.value)} placeholder={placeholder} onFocus={()=>setF(true)} onBlur={()=>setF(false)}
      style={{flex:1,minWidth:0,background:'transparent',border:0,outline:0,fontSize:size==='lg'?16:size==='sm'?12:14,color:'var(--text-primary)',...inputStyle}}/>
  </label>;
}
