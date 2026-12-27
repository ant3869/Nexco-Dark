import React from 'react';
import {Icon} from '../core/Icon.jsx';
/** Underline tabs with a glowing indicator that slides between tabs. tabs: string[] or {id,label,icon,count}. */
export function Tabs({tabs=[],value,onChange,tone='blue',size='md',style}){
  const refs=React.useRef({});const [ind,setInd]=React.useState({left:0,width:0});const [hv,setHv]=React.useState(null);
  const list=tabs.map(t=>typeof t==='string'?{id:t,label:t}:t);const cur=value??list[0]?.id;
  React.useLayoutEffect(()=>{const el=refs.current[cur];if(el)setInd({left:el.offsetLeft,width:el.offsetWidth})},[cur,list.length]);
  return <div role="tablist" style={{position:'relative',display:'flex',gap:2,overflowX:'auto',boxShadow:'inset 0 -1px 0 var(--border)',...style}}>
    {list.map(t=>{const a=t.id===cur;
      return <button key={t.id} ref={el=>{refs.current[t.id]=el}} role="tab" aria-selected={a} onClick={()=>onChange&&onChange(t.id)} onMouseEnter={()=>setHv(t.id)} onMouseLeave={()=>setHv(null)}
        style={{display:'inline-flex',alignItems:'center',gap:6,padding:size==='sm'?'7px 10px':'10px 12px',border:0,background:'transparent',cursor:'pointer',whiteSpace:'nowrap',fontSize:size==='sm'?12:13,fontWeight:a?500:400,color:a||hv===t.id?'var(--text-primary)':'var(--text-secondary)',transition:'color 150ms'}}>
        {t.icon&&(typeof t.icon==='string'?<Icon name={t.icon} size={14}/>:t.icon)}{t.label}
        {t.count!=null&&<span style={{fontFamily:'var(--font-mono)',fontSize:10,lineHeight:'14px',padding:'0 5px',borderRadius:9999,background:a?`color-mix(in srgb, var(--${tone}-500) 15%, transparent)`:'var(--bg-card-hover)',color:a?`var(--${tone}-400)`:'var(--text-secondary)'}}>{t.count}</span>}
      </button>})}
    <span style={{position:'absolute',bottom:0,left:ind.left,width:ind.width,height:2,borderRadius:2,background:`var(--${tone}-400)`,boxShadow:`0 0 8px color-mix(in srgb, var(--${tone}-400) 60%, transparent)`,transition:'left .28s var(--ease-out-expo), width .28s var(--ease-out-expo)'}}></span>
  </div>;
}
