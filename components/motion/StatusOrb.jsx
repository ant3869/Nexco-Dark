import React from 'react';
/** Breathing status orb: solid glowing dot with an expanding ring. Use for live/online/degraded/offline. */
export function StatusOrb({tone='green',size=10,pulse=true,label,style}){
  const c=`var(--${tone}-400)`;
  return <span style={{display:'inline-flex',alignItems:'center',gap:8,fontSize:12,color:'var(--text-secondary)',...style}}>
    <span style={{position:'relative',width:size,height:size,flexShrink:0}}>
      {pulse&&<span style={{position:'absolute',inset:0,borderRadius:9999,background:c,animation:'orb-ring 2.4s var(--ease-out-expo) infinite'}}></span>}
      <span style={{position:'absolute',inset:0,borderRadius:9999,background:c,boxShadow:`0 0 ${Math.round(size*1.2)}px color-mix(in srgb, ${c} 55%, transparent)`,animation:pulse?'orb-breathe 3s ease-in-out infinite':'none'}}></span>
    </span>
    {label}
  </span>;
}
