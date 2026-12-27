import React from 'react';
import {Badge} from '../core/Badge.jsx';
/** Live log feed. Newest first; each new row rises in. Pass items with a stable id. */
export function ActivityFeed({items=[],max=8,timeWidth=56,style}){
  return <div style={{display:'flex',flexDirection:'column',minWidth:0,...style}}>
    {items.length===0&&<div style={{padding:'16px 0',fontSize:12,color:'var(--text-muted)'}}>No activity yet</div>}
    {items.slice(0,max).map((it,i)=><div key={it.id??i} style={{display:'grid',gridTemplateColumns:`${timeWidth}px auto minmax(0,1fr)`,alignItems:'center',gap:10,padding:'7px 0',borderTop:i?'1px solid var(--border-subtle)':'none',animation:'rise-in var(--dur-rise) var(--ease-out-expo) both',opacity:Math.max(.6,1-i*.06),fontSize:12}}>
      <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--text-muted)',fontVariantNumeric:'tabular-nums'}}>{it.time}</span>
      <Badge tone={it.tone||'zinc'}>{it.source}</Badge>
      <span style={{color:'var(--text-secondary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{it.text}</span>
    </div>)}
  </div>;
}
