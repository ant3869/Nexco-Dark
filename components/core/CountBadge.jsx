import React from 'react';
/** Round tabular count — blue (sidebar nav) or neutral (kanban column headers). */
export function CountBadge({count,tone='blue',style}){
  const s=tone==='neutral'?{background:'var(--bg-card)',border:'1px solid var(--border)',color:'var(--text-muted)'}:{background:'color-mix(in srgb, var(--blue-400) 20%, transparent)',color:'var(--blue-400)',border:'1px solid transparent'};
  return <span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:20,height:20,padding:'0 5px',borderRadius:9999,fontSize:10,fontWeight:600,fontVariantNumeric:'tabular-nums',...s,...style}}>{count}</span>;
}
