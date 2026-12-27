import React from 'react';
/** Inline filter tabs with counts. variant "text" (To-Do / Content / Memory) or "chip" (Inventory category pills). */
export function FilterTabs({items=[],value,onChange,variant='text',style}){
  return <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:variant==='chip'?6:4,...style}}>
    {items.map(it=>{const a=it.id===value;
      const base=variant==='chip'
        ?{padding:'5px 10px',borderRadius:9999,border:'1px solid',fontSize:12,background:a?'color-mix(in srgb, var(--blue-500) 15%, transparent)':'var(--bg-card)',borderColor:a?'color-mix(in srgb, var(--blue-500) 40%, transparent)':'var(--border)',color:a?'var(--blue-400)':'var(--text-muted)'}
        :{padding:'5px 12px',borderRadius:6,border:'1px solid transparent',fontSize:14,background:a?'var(--bg-card-hover)':'transparent',color:a?'var(--text-primary)':'var(--text-muted)',fontWeight:a?500:400};
      return <button key={it.id} onClick={()=>onChange&&onChange(it.id)} style={{display:'inline-flex',alignItems:'center',gap:6,cursor:'pointer',whiteSpace:'nowrap',fontFamily:'var(--font-sans)',transition:'background-color 150ms,color 150ms',...base}}>
        {it.icon}{it.label}{it.count!=null&&<span style={{color:a&&variant==='text'?'var(--text-secondary)':'var(--text-muted)',opacity:a?1:0.7,fontVariantNumeric:'tabular-nums',fontSize:'0.9em'}}>{it.count}</span>}
      </button>;})}
  </div>;
}
