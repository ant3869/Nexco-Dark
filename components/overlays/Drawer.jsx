import React from 'react';
import {Icon} from '../core/Icon.jsx';
function CloseBtn({onClick}){const [h,setH]=React.useState(false);
  return <button aria-label="Close" onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:'flex',padding:5,border:0,borderRadius:6,cursor:'pointer',background:h?'var(--bg-card-hover)':'transparent',color:h?'var(--text-primary)':'var(--text-secondary)',transition:'background-color 150ms, color 150ms'}}><Icon name="X" size={15}/></button>}
/** Right-edge detail panel (the app's research/detail drawer). Slides in with drawer-in. */
export function Drawer({open,onClose,title,subtitle,children,footer,width=440,overlay=true,style}){
  React.useEffect(()=>{if(!open)return;const f=e=>{if(e.key==='Escape'&&onClose)onClose()};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[open,onClose]);
  if(!open)return null;
  return <div onMouseDown={e=>{if(e.target===e.currentTarget&&onClose)onClose()}} style={{position:'fixed',inset:0,zIndex:55,background:overlay?'rgba(0,0,0,.4)':'transparent',pointerEvents:overlay?'auto':'none',animation:'fade-in .16s ease both'}}>
    <aside role="dialog" style={{position:'absolute',top:0,right:0,bottom:0,width:'100%',maxWidth:width,display:'flex',flexDirection:'column',background:'var(--bg-surface)',borderLeft:'1px solid var(--border)',boxShadow:'-24px 0 48px -16px rgba(0,0,0,.5)',color:'var(--text-primary)',fontFamily:'var(--font-sans)',pointerEvents:'auto',animation:'drawer-in var(--dur-drawer) var(--ease-out-expo) both',...style}}>
      <div style={{display:'flex',alignItems:'flex-start',gap:8,padding:'14px 12px 14px 16px',borderBottom:'1px solid var(--border)'}}>
        <div style={{flex:1,minWidth:0}}><div style={{fontSize:15,fontWeight:600,letterSpacing:'-.01em'}}>{title}</div>{subtitle&&<div style={{fontSize:12,color:'var(--text-secondary)',marginTop:2}}>{subtitle}</div>}</div>
        <CloseBtn onClick={onClose}/>
      </div>
      <div style={{flex:1,overflow:'auto',padding:16,fontSize:13,lineHeight:1.6,color:'var(--text-secondary)'}}>{children}</div>
      {footer&&<div style={{display:'flex',justifyContent:'flex-end',gap:8,padding:'12px 16px',borderTop:'1px solid var(--border)'}}>{footer}</div>}
    </aside>
  </div>;
}
