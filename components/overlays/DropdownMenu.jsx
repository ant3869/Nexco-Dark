import React from 'react';
import {Icon} from '../core/Icon.jsx';
import {mixc} from '../core/motion.js';
/** Click-to-open action menu. items: {label, icon, shortcut, tone, onSelect} · '-' divider · {heading}. */
export function DropdownMenu({trigger,items=[],align='start',width=200,defaultOpen=false,style}){
  const [o,setO]=React.useState(defaultOpen);const [hi,setHi]=React.useState(-1);const ref=React.useRef(null);
  React.useEffect(()=>{if(!o)return;const f=e=>{if(ref.current&&!ref.current.contains(e.target))setO(false)};const k=e=>{if(e.key==='Escape')setO(false)};document.addEventListener('mousedown',f);window.addEventListener('keydown',k);return()=>{document.removeEventListener('mousedown',f);window.removeEventListener('keydown',k)}},[o]);
  return <span ref={ref} style={{position:'relative',display:'inline-flex',...style}}>
    <span onClick={()=>setO(v=>!v)} style={{display:'inline-flex'}}>{trigger}</span>
    {o&&<div role="menu" style={{position:'absolute',top:'calc(100% + 4px)',[align==='end'?'right':'left']:0,zIndex:65,minWidth:width,padding:4,background:'var(--bg-surface)',border:'1px solid var(--border)',borderRadius:8,boxShadow:'0 16px 32px -8px rgba(0,0,0,.6)',fontFamily:'var(--font-sans)',animation:'pop-in .16s var(--ease-out-expo) both'}}>
      {items.map((it,i)=>{
        if(it==='-')return <div key={i} style={{height:1,background:'var(--border)',margin:'4px 0'}}></div>;
        if(it.heading)return <div key={i} style={{padding:'6px 8px 4px',fontSize:10,fontWeight:600,letterSpacing:'.05em',textTransform:'uppercase',color:'var(--text-muted)'}}>{it.heading}</div>;
        const a=hi===i;
        return <button key={i} role="menuitem" disabled={it.disabled} onMouseEnter={()=>setHi(i)} onMouseLeave={()=>setHi(-1)} onClick={()=>{setO(false);it.onSelect&&it.onSelect()}}
          style={{display:'flex',alignItems:'center',gap:8,width:'100%',padding:'6px 8px',border:0,borderRadius:5,textAlign:'left',fontSize:13,cursor:it.disabled?'default':'pointer',opacity:it.disabled?.4:1,background:a&&!it.disabled?(it.tone?mixc(it.tone+'-950',60):'var(--bg-card-hover)'):'transparent',color:it.tone?`var(--${it.tone}-400)`:a?'var(--text-primary)':'var(--text-secondary)',transition:'background-color 120ms, color 120ms'}}>
          {it.icon&&(typeof it.icon==='string'?<Icon name={it.icon} size={14}/>:it.icon)}
          <span style={{flex:1}}>{it.label}</span>
          {it.shortcut&&<span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--text-muted)'}}>{it.shortcut}</span>}
        </button>})}
    </div>}
  </span>;
}
