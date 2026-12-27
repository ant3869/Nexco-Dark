import React from 'react';
import {Icon} from './Icon.jsx';
/** Recessive metadata tag (task labels, #hashtags). */
export function Tag({children,icon=true,hash=false,style}){
  return <span style={{display:'inline-flex',alignItems:'center',gap:4,padding:'2px 8px',borderRadius:4,background:'var(--bg-base)',border:'1px solid var(--border-subtle)',fontSize:10,lineHeight:'16px',color:'var(--text-muted)',whiteSpace:'nowrap',...style}}>
    {icon&&!hash&&<Icon name="Tag" size={10}/>}{hash?'#':''}{children}
  </span>;
}
