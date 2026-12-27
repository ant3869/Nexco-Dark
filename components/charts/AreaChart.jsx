import React from 'react';
import {useEntered,useWidth} from '../core/motion.js';
function niceMax(v){const p=Math.pow(10,Math.floor(Math.log10(v)));const m=v/p;return (m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p}
/** Multi-series line/area chart. Lines draw in, fills fade up, hover shows a crosshair readout. Fills container width. */
export function AreaChart({series=[],labels=[],height=200,fill=true,yTicks=4,format=v=>v,style}){
  const [ref,w]=useWidth(600);const [hi,setHi]=React.useState(null);
  const [on,rm]=useEntered(JSON.stringify(series.map(s=>s.data)));const uid=React.useId().replace(/:/g,'');
  const all=series.flatMap(s=>s.data);const max=niceMax(Math.max(1,...all));
  const L=40,R=8,T=8,B=22;const iw=Math.max(10,w-L-R),ih=height-T-B;const len=Math.max(labels.length,...series.map(s=>s.data.length),2);const n=len-1;
  const x=i=>L+i*iw/n,y=v=>T+ih-(v/max)*ih;
  const ticks=Array.from({length:yTicks+1},(_,i)=>max*i/yTicks);const step=Math.max(1,Math.ceil(len/Math.max(2,Math.floor(iw/56))));
  const mono={fill:'var(--text-muted)',fontSize:10,fontFamily:'var(--font-mono)'};
  const move=e=>{const r=e.currentTarget.getBoundingClientRect();const i=Math.round((e.clientX-r.left-L)/iw*n);setHi(i<0||i>n?null:i)};
  return <div ref={ref} style={{position:'relative',width:'100%',...style}}>
    <svg width={w} height={height} style={{display:'block'}} onMouseMove={move} onMouseLeave={()=>setHi(null)}>
      <defs>{series.map((s,k)=><linearGradient key={k} id={uid+'g'+k} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style={{stopColor:`var(--${s.tone||'blue'}-500)`,stopOpacity:.22}}></stop><stop offset="100%" style={{stopColor:`var(--${s.tone||'blue'}-500)`,stopOpacity:0}}></stop></linearGradient>)}</defs>
      {ticks.map((t,i)=><g key={i}><line x1={L} x2={w-R} y1={y(t)} y2={y(t)} style={{stroke:i?'var(--border-subtle)':'var(--border)'}}></line><text x={L-8} y={y(t)} dy="0.32em" textAnchor="end" style={mono}>{format(t)}</text></g>)}
      {labels.map((l,i)=>i%step===0&&<text key={i} x={x(i)} y={height-6} textAnchor={i===0?'start':i===n?'end':'middle'} style={mono}>{l}</text>)}
      {series.map((s,k)=>{const t=s.tone||'blue';const d=s.data.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' ');
        return <g key={k}>
          {fill&&<path d={`${d} L${x(s.data.length-1)} ${T+ih} L${x(0)} ${T+ih} Z`} style={{fill:`url(#${uid}g${k})`,opacity:on?1:0,transition:rm?'none':`opacity .9s ease ${.4+k*.15}s`}}></path>}
          <path d={d} pathLength="1" style={{fill:'none',stroke:`var(--${t}-400)`,strokeWidth:1.75,strokeLinejoin:'round',strokeLinecap:'round',strokeDasharray:1,strokeDashoffset:on?0:1,transition:rm?'none':`stroke-dashoffset var(--dur-draw) var(--ease-out-expo) ${k*.15}s`}}></path>
        </g>})}
      {hi!=null&&<g><line x1={x(hi)} x2={x(hi)} y1={T} y2={T+ih} strokeDasharray="3 3" style={{stroke:'var(--text-muted)'}}></line>{series.map((s,k)=>s.data[hi]!=null&&<circle key={k} cx={x(hi)} cy={y(s.data[hi])} r="3.5" strokeWidth="2" style={{fill:'var(--bg-card)',stroke:`var(--${s.tone||'blue'}-400)`}}></circle>)}</g>}
    </svg>
    {hi!=null&&<div style={{position:'absolute',top:4,left:Math.max(L,Math.min(x(hi)+12,w-150)),pointerEvents:'none',background:'var(--bg-card-hover)',border:'1px solid var(--border)',borderRadius:6,padding:'6px 8px',fontSize:11,minWidth:130,display:'flex',flexDirection:'column',gap:3,animation:'fade-in .12s ease both'}}>
      <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--text-muted)'}}>{labels[hi]}</div>
      {series.map((s,k)=><div key={k} style={{display:'flex',alignItems:'center',gap:6,color:'var(--text-secondary)'}}><span style={{width:6,height:6,borderRadius:9999,background:`var(--${s.tone||'blue'}-400)`}}></span>{s.name}<span style={{marginLeft:'auto',fontFamily:'var(--font-mono)',color:'var(--text-primary)'}}>{format(s.data[hi])}</span></div>)}
    </div>}
  </div>;
}
