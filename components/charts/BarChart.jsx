import React from 'react';
import {useEntered,mixc} from '../core/motion.js';
/** Vertical bars that grow up in a stagger. Glow recipe: tinted fill + bright -400 cap. Hover shows the value. */
export function BarChart({data=[],tone='blue',height=160,format=v=>v,showValues=false,style}){
  const [on,rm]=useEntered(data.map(d=>d.value).join(','));const [hi,setHi]=React.useState(null);
  const max=Math.max(1,...data.map(d=>d.value));
  return <div style={{display:'flex',flexDirection:'column',gap:6,minWidth:0,...style}}>
    <div style={{display:'flex',alignItems:'flex-end',gap:6,height,paddingTop:18,boxShadow:'inset 0 -1px 0 var(--border)'}}>
      {data.map((d,i)=>{const t=d.tone||tone;const a=hi===i;
        return <div key={i} onMouseEnter={()=>setHi(i)} onMouseLeave={()=>setHi(null)} style={{flex:1,minWidth:0,height:'100%',display:'flex',alignItems:'flex-end',justifyContent:'center'}}>
          <div style={{position:'relative',width:'100%',maxWidth:40,height:`${d.value/max*100}%`,minHeight:2}}>
            {(showValues||a)&&<div style={{position:'absolute',bottom:'100%',left:'50%',transform:'translateX(-50%)',marginBottom:4,fontSize:10,fontFamily:'var(--font-mono)',color:`var(--${t}-400)`,whiteSpace:'nowrap',opacity:on?1:0,transition:'opacity .3s ease'}}>{format(d.value)}</div>}
            <div style={{position:'absolute',inset:0,borderRadius:'4px 4px 0 0',background:mixc(t+'-500',a?32:18),borderTop:`2px solid var(--${t}-400)`,transformOrigin:'bottom',transform:`scaleY(${on?1:0})`,transition:rm?'none':`transform .7s var(--ease-out-expo) ${i*45}ms, background-color 150ms`}}></div>
          </div>
        </div>})}
    </div>
    <div style={{display:'flex',gap:6}}>{data.map((d,i)=><div key={i} style={{flex:1,minWidth:0,textAlign:'center',fontSize:10,fontFamily:'var(--font-mono)',color:hi===i?'var(--text-secondary)':'var(--text-muted)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{d.label}</div>)}</div>
  </div>;
}
