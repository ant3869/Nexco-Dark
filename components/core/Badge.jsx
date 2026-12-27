import React from 'react';
import {toneStyle,toneVar} from './tone.js';
const SIZES={sm:{fontSize:11,padding:'1px 6px',lineHeight:'16px',gap:4},md:{fontSize:12,padding:'3px 8px',lineHeight:'16px',gap:5},lg:{fontSize:14,padding:'4px 9px',lineHeight:'18px',gap:6}};
/** Glowing status/priority/source badge: bright -400 text on a dark tinted fill with a tinted 1px border. */
export function Badge({tone='blue',variant='soft',size='sm',shape='rounded',dot=false,icon=null,shade=400,weight=500,children,style}){
  const t=toneStyle(tone,variant,shade);
  return <span style={{display:'inline-flex',alignItems:'center',whiteSpace:'nowrap',border:'1px solid',borderRadius:shape==='pill'?9999:6,fontFamily:'var(--font-sans)',fontWeight:weight,fontVariantNumeric:'tabular-nums',...SIZES[size],...t,...style}}>
    {dot&&<span style={{width:6,height:6,borderRadius:9999,background:tone==='zinc'?'var(--zinc-500)':toneVar(tone,tone==='blue'||tone==='amber'?400:500),flexShrink:0}}></span>}
    {icon}
    {children}
  </span>;
}
