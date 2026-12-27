import React from 'react';
import {useEntered,useWidth} from '../core/motion.js';
/** Minimal trend line that draws in left→right, with a soft area fill and a live end dot. fluid = fill container width. */
export function Sparkline({data=[],tone='green',width=120,height=32,fluid=false,fill=true,dot=true,strokeWidth=1.5,style}){
  const [ref,mw]=useWidth(width);const W=fluid?mw:width;
  const [on,rm]=useEntered(data.join(','));const uid=React.useId().replace(/:/g,'');
  if(data.length<2)return <div ref={ref} style={{width:fluid?'100%':width,height,...style}}></div>;
  const min=Math.min(...data),max=Math.max(...data),p=strokeWidth+2;
  const sx=i=>p+i*(W-2*p)/(data.length-1),sy=v=>height-p-(max===min?.5:(v-min)/(max-min))*(height-2*p);
  const pts=data.map((v,i)=>[sx(i),sy(v)]);const line=pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');
  const last=pts[pts.length-1];const c=`var(--${tone}-400)`;
  return <div ref={ref} style={{width:fluid?'100%':width,...style}}>
    <svg width={W} height={height} style={{display:'block',overflow:'visible'}}>
      <defs><linearGradient id={'sg'+uid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style={{stopColor:`var(--${tone}-500)`,stopOpacity:.25}}></stop><stop offset="100%" style={{stopColor:`var(--${tone}-500)`,stopOpacity:0}}></stop></linearGradient></defs>
      {fill&&<path d={`${line} L${last[0]} ${height} L${pts[0][0]} ${height} Z`} style={{fill:`url(#sg${uid})`,opacity:on?1:0,transition:rm?'none':'opacity .8s ease .5s'}}></path>}
      <path d={line} pathLength="1" style={{fill:'none',stroke:c,strokeWidth,strokeLinejoin:'round',strokeLinecap:'round',strokeDasharray:1,strokeDashoffset:on?0:1,transition:rm?'none':'stroke-dashoffset var(--dur-draw) var(--ease-out-expo)'}}></path>
      {dot&&<circle cx={last[0]} cy={last[1]} r="2.5" style={{fill:c,opacity:on?1:0,transition:rm?'none':'opacity .3s ease 1s'}}></circle>}
    </svg>
  </div>;
}
