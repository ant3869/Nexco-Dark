import React from 'react';
import {useReducedMotion,useWidth} from '../core/motion.js';
const DEF_NODES=[{id:'core',label:'Core',x:50,y:50,tone:'violet',r:8},{id:'tasks',label:'Tasks',x:50,y:12,tone:'green'},{id:'oc',label:'OpenClaw',x:16,y:26,tone:'amber'},{id:'hm',label:'Hermes',x:84,y:26,tone:'blue'},{id:'cl',label:'Claude',x:82,y:78,tone:'violet'},{id:'mem',label:'Memory',x:18,y:78,tone:'teal'},{id:'inv',label:'Inventory',x:50,y:90,tone:'zinc',active:false}];
const DEF_EDGES=[['core','tasks'],['oc','core'],['hm','core'],['core','cl'],['mem','core'],['oc','tasks'],['hm','cl'],['core','inv']];
/** Node/network graph: pulsing halos on active nodes, packets travelling along edges. x/y are 0–100 percentages. */
export function PulseGraph({nodes=DEF_NODES,edges=DEF_EDGES,height=240,speed=2.2,showLabels=true,style}){
  const [ref,w]=useWidth(480);const rm=useReducedMotion();
  const by={};nodes.forEach(n=>{by[n.id]=n});
  const pad=18;const P=n=>[pad+n.x/100*(w-2*pad),pad+n.y/100*(height-2*pad-(showLabels?12:0))];
  const tc=n=>n.active===false?'zinc':(n.tone||'blue');
  return <div ref={ref} style={{width:'100%',...style}}>
    <svg width={w} height={height} style={{display:'block',overflow:'visible'}}>
      {edges.map(([a,b],i)=>{const A=by[a],B=by[b];if(!A||!B)return null;const [x1,y1]=P(A),[x2,y2]=P(B);const live=A.active!==false&&B.active!==false;const t=tc(A);
        return <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1" strokeDasharray={live?'none':'3 4'} style={{stroke:'var(--border)'}}></line>
          {live&&!rm&&<g>
            <circle r="5" style={{fill:`var(--${t}-500)`,opacity:.22}}>{React.createElement('animateMotion',{dur:`${speed+(i%3)*0.5}s`,begin:`${(i*0.37)%speed}s`,repeatCount:'indefinite',path:`M${x1} ${y1} L${x2} ${y2}`})}</circle>
            <circle r="2" style={{fill:`var(--${t}-400)`}}>{React.createElement('animateMotion',{dur:`${speed+(i%3)*0.5}s`,begin:`${(i*0.37)%speed}s`,repeatCount:'indefinite',path:`M${x1} ${y1} L${x2} ${y2}`})}</circle>
          </g>}
        </g>})}
      {nodes.map((n,i)=>{const [x,y]=P(n);const r=n.r||5;const t=tc(n);const on=n.active!==false;
        return <g key={n.id}>
          {on&&<circle cx={x} cy={y} r={r*2} style={{fill:`var(--${t}-500)`,opacity:.18,transformBox:'fill-box',transformOrigin:'center',animation:rm?'none':`node-pulse 2.8s ease-in-out ${i*0.35}s infinite`}}></circle>}
          <circle cx={x} cy={y} r={r} strokeWidth="1.5" style={{fill:'var(--bg-card)',stroke:on?`var(--${t}-400)`:'var(--zinc-700)'}}></circle>
          <circle cx={x} cy={y} r={r*0.42} style={{fill:on?`var(--${t}-400)`:'var(--zinc-700)'}}></circle>
          {showLabels&&<text x={x} y={y+r+13} textAnchor="middle" style={{fill:on?'var(--text-secondary)':'var(--text-muted)',fontSize:10.5,fontFamily:'var(--font-sans)'}}>{n.label}</text>}
        </g>})}
    </svg>
  </div>;
}
