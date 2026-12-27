import React from 'react';
import {useReducedMotion} from '../core/motion.js';
/** Streams text in chunk-by-chunk like model output, with a block caret. Restarts when text changes. */
export function StreamingText({text='',speed=28,startDelay=0,caret=true,tone='violet',onDone,style}){
  const rm=useReducedMotion();const [n,setN]=React.useState(rm?text.length:0);
  React.useEffect(()=>{
    if(rm){setN(text.length);onDone&&onDone();return}
    setN(0);let i=0,t;
    const step=()=>{i+=1+Math.floor(Math.random()*3);setN(Math.min(i,text.length));if(i<text.length)t=setTimeout(step,speed*(0.5+Math.random()));else onDone&&onDone()};
    t=setTimeout(step,startDelay);return()=>clearTimeout(t);
  },[text,rm]);
  const done=n>=text.length;
  return <span style={{whiteSpace:'pre-wrap',...style}}>{text.slice(0,n)}{caret&&<span aria-hidden="true" style={{display:'inline-block',width:'0.5em',height:'1.05em',verticalAlign:'-0.15em',marginLeft:2,borderRadius:1,background:`var(--${tone}-400)`,opacity:.85,animation:done?'caret-blink 1s steps(1) infinite':'none'}}></span>}</span>;
}
