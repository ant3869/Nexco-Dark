import React from 'react';
const P={top:{bottom:'calc(100% + 6px)',left:'50%',transform:'translateX(-50%)'},bottom:{top:'calc(100% + 6px)',left:'50%',transform:'translateX(-50%)'},left:{right:'calc(100% + 6px)',top:'50%',transform:'translateY(-50%)'},right:{left:'calc(100% + 6px)',top:'50%',transform:'translateY(-50%)'}};
/** Small hover/focus label. content can include a Kbd. */
export function Tooltip({content,side='top',delay=250,open:forced,children,style}){
  const [o,setO]=React.useState(false);const t=React.useRef();
  const show=()=>{clearTimeout(t.current);t.current=setTimeout(()=>setO(true),delay)};const hide=()=>{clearTimeout(t.current);setO(false)};
  React.useEffect(()=>()=>clearTimeout(t.current),[]);
  const vis=forced??o;
  return <span onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide} style={{position:'relative',display:'inline-flex',...style}}>
    {children}
    {vis&&<span role="tooltip" style={{position:'absolute',zIndex:70,...P[side],display:'inline-flex',alignItems:'center',gap:6,whiteSpace:'nowrap',pointerEvents:'none',background:'var(--bg-card-hover)',border:'1px solid var(--border)',borderRadius:6,padding:'4px 8px',fontSize:11,lineHeight:'16px',color:'var(--text-primary)',fontFamily:'var(--font-sans)',boxShadow:'0 8px 20px -6px rgba(0,0,0,.5)',animation:'fade-in .12s ease both'}}>{content}</span>}
  </span>;
}
