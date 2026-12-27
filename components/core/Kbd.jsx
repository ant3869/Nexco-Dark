import React from 'react';
/** Keyboard hint (⌘K, ^T, ESC). */
export function Kbd({children,style}){
  return <kbd style={{display:'inline-flex',alignItems:'center',justifyContent:'center',padding:'0 4px',borderRadius:4,background:'var(--border)',color:'var(--text-muted)',fontFamily:'var(--font-mono)',fontSize:10,lineHeight:'16px',...style}}>{children}</kbd>;
}
