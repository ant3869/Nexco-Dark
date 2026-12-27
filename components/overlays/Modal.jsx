import React from 'react';
import {Icon} from '../core/Icon.jsx';
function useEsc(open,onClose){React.useEffect(()=>{if(!open)return;const f=e=>{if(e.key==='Escape'&&onClose)onClose()};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[open,onClose])}
function CloseBtn({onClick}){const [h,setH]=React.useState(false);
  return <button aria-label="Close" onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:'flex',padding:5,border:0,borderRadius:6,cursor:'pointer',background:h?'var(--bg-card-hover)':'transparent',color:h?'var(--text-primary)':'var(--text-secondary)',transition:'background-color 150ms, color 150ms'}}><Icon name="X" size={15}/></button>}
/** Centered dialog on a dimmed backdrop. Esc or backdrop click closes. Pops in. */
export function Modal({open,onClose,title,children,footer,width=460,style}){
  useEsc(open,onClose);if(!open)return null;
  return <div onMouseDown={e=>{if(e.target===e.currentTarget&&onClose)onClose()}} style={{position:'fixed',inset:0,zIndex:60,background:'rgba(0,0,0,.6)',display:'flex',alignItems:'center',justifyContent:'center',padding:20,animation:'fade-in .16s ease both'}}>
    <div role="dialog" aria-modal="true" style={{width:'100%',maxWidth:width,maxHeight:'calc(100vh - 40px)',display:'flex',flexDirection:'column',background:'var(--bg-surface)',border:'1px solid var(--border)',borderRadius:12,boxShadow:'0 25px 50px -12px rgba(0,0,0,.6)',color:'var(--text-primary)',fontFamily:'var(--font-sans)',animation:'pop-in var(--dur-pop) var(--ease-out-expo) both',...style}}>
      {title&&<div style={{display:'flex',alignItems:'center',gap:8,padding:'14px 12px 14px 16px',borderBottom:'1px solid var(--border)'}}><div style={{flex:1,fontSize:15,fontWeight:600,letterSpacing:'-.01em'}}>{title}</div><CloseBtn onClick={onClose}/></div>}
      <div style={{padding:16,fontSize:13,lineHeight:1.6,color:'var(--text-secondary)',overflow:'auto'}}>{children}</div>
      {footer&&<div style={{display:'flex',justifyContent:'flex-end',gap:8,padding:'12px 16px',borderTop:'1px solid var(--border)'}}>{footer}</div>}
    </div>
  </div>;
}
