import React from 'react';
/** Compact segmented switch — agent source picker (OpenClaw / Hermes). */
export function ToggleGroup({options=[],value,onChange,tone='violet',size='sm',style}){
  return <div style={{display:'inline-flex',alignItems:'center',padding:2,borderRadius:8,border:`1px solid color-mix(in srgb, var(--${tone}-900) 40%, transparent)`,background:`color-mix(in srgb, var(--${tone}-950) 20%, transparent)`,...style}}>
    {options.map(o=>{const a=o===value;return <button key={o} onClick={()=>onChange&&onChange(o)} style={{border:0,cursor:'pointer',borderRadius:6,padding:size==='md'?'6px 14px':'3px 9px',fontSize:size==='md'?14:11,fontWeight:a?600:400,fontFamily:'var(--font-sans)',background:a?`color-mix(in srgb, var(--${tone}-500) 25%, transparent)`:'transparent',color:a?`var(--${tone}-100)`:`color-mix(in srgb, var(--${tone}-400) 60%, transparent)`}}>{o}</button>})}
  </div>;
}
