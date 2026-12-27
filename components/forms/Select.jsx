import React from 'react';
import {Icon} from '../core/Icon.jsx';
export function Select({value,options=[],onChange,size='md',style}){
  return <label style={{position:'relative',display:'inline-flex',alignItems:'center',flexShrink:0,...style}}>
    <select value={value} onChange={e=>onChange&&onChange(e.target.value)} style={{appearance:'none',WebkitAppearance:'none',background:'var(--bg-base)',border:'1px solid var(--border)',borderRadius:8,color:'var(--text-primary)',fontSize:size==='sm'?12:14,padding:size==='sm'?'5px 28px 5px 10px':'9px 34px 9px 14px',cursor:'pointer',outline:0}}>
      {options.map(o=>{const v=typeof o==='string'?o:o.value;const l=typeof o==='string'?o:o.label;return <option key={v} value={v}>{l}</option>})}
    </select>
    <span style={{position:'absolute',right:size==='sm'?8:12,pointerEvents:'none',color:'var(--text-secondary)',display:'flex'}}><Icon name="ChevronDown" size={size==='sm'?12:14}/></span>
  </label>;
}
