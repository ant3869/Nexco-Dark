import React from 'react';
import {useEntered} from '../core/motion.js';
/** Donut with segments that sweep in. Hovering a segment or legend row focuses it in the centre readout. */
export function DonutChart({data=[],size=140,thickness=14,label='Total',value,legend=true,format=v=>v,style}){
  const [on,rm]=useEntered(data.map(d=>d.value).join(','));const [hi,setHi]=React.useState(null);
  const total=data.reduce((a,d)=>a+d.value,0)||1;const r=(size-thickness)/2-2;const C=2*Math.PI*r;let acc=0;
  const f=hi!=null?data[hi]:null;
  return <div style={{display:'flex',alignItems:'center',gap:20,flexWrap:'wrap',...style}}>
    <div style={{position:'relative',width:size,height:size,flexShrink:0}}>
      <svg width={size} height={size} style={{display:'block',transform:'rotate(-90deg)'}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={thickness} style={{stroke:'var(--bg-card-hover)'}}></circle>
        {data.map((d,i)=>{const len=d.value/total*C;const gap=data.length>1?Math.min(3,len/2):0;const off=acc;acc+=len;const t=d.tone||'blue';
          return <circle key={i} cx={size/2} cy={size/2} r={r} fill="none" strokeWidth={hi===i?thickness+4:thickness} onMouseEnter={()=>setHi(i)} onMouseLeave={()=>setHi(null)}
            style={{stroke:`var(--${t}-400)`,opacity:hi==null||hi===i?1:.35,strokeDasharray:`${on?Math.max(0,len-gap):0} ${C}`,strokeDashoffset:-off,transition:rm?'none':`stroke-dasharray .9s var(--ease-out-expo) ${i*90}ms, opacity 150ms, stroke-width 150ms`,cursor:'default'}}></circle>})}
      </svg>
      <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',pointerEvents:'none',gap:4}}>
        <div style={{fontSize:22,fontWeight:600,lineHeight:1,fontVariantNumeric:'tabular-nums',color:f?`var(--${f.tone||'blue'}-400)`:'var(--text-primary)'}}>{f?format(f.value):(value??format(total))}</div>
        <div style={{fontSize:10,letterSpacing:'.05em',textTransform:'uppercase',color:'var(--text-muted)'}}>{f?f.label:label}</div>
      </div>
    </div>
    {legend&&<div style={{display:'flex',flexDirection:'column',gap:6,flex:1,minWidth:120}}>
      {data.map((d,i)=><div key={i} onMouseEnter={()=>setHi(i)} onMouseLeave={()=>setHi(null)} style={{display:'flex',alignItems:'center',gap:8,fontSize:12,color:hi===i?'var(--text-primary)':'var(--text-secondary)'}}>
        <span style={{width:8,height:8,borderRadius:2,background:`var(--${d.tone||'blue'}-400)`,flexShrink:0}}></span>
        <span style={{flex:1,minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{d.label}</span>
        <span style={{fontFamily:'var(--font-mono)',fontSize:11,color:'var(--text-muted)'}}>{Math.round(d.value/total*100)}%</span>
      </div>)}
    </div>}
  </div>;
}
