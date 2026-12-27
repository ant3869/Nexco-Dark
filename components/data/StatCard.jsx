import React from 'react';
/** KPI tile: icon + uppercase label, large value. Value can glow in a tone. */
export function StatCard({icon,label,value,tone=null,style}){
  const c=tone?`var(--${tone}-400)`:'var(--text-primary)';
  return <div style={{background:'var(--bg-card)',border:'1px solid var(--border-subtle)',borderRadius:12,padding:'20px 20px 18px',display:'flex',flexDirection:'column',gap:10,minWidth:0,...style}}>
    <div style={{display:'flex',alignItems:'center',gap:6,fontSize:11,letterSpacing:'0.05em',textTransform:'uppercase',color:'var(--text-muted)'}}><span style={{display:'flex',color:tone?c:'var(--text-muted)'}}>{icon}</span>{label}</div>
    <div style={{fontSize:24,fontWeight:600,lineHeight:1,color:c,fontVariantNumeric:'tabular-nums'}}>{value}</div>
  </div>;
}
