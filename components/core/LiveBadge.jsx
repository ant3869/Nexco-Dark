import React from 'react';
/** Pulsing dot + label for connected streams. */
export function LiveBadge({label='Live',tone='blue',pulse=true,style}){
  return <span style={{display:'inline-flex',alignItems:'center',gap:4,fontSize:10,lineHeight:'16px',color:`var(--${tone}-400)`,...style}}>
    <span className={pulse?'animate-pulse':''} style={{width:6,height:6,borderRadius:9999,background:`var(--${tone}-400)`}}></span>{label}
  </span>;
}
