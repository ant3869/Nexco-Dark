import React from 'react';
const mix=(v,p)=>`color-mix(in srgb, var(--${v}) ${p}%, transparent)`;
const V={
  default:{background:'var(--bg-card)',borderColor:'var(--border)',color:'var(--text-secondary)'},
  ghost:{background:'transparent',borderColor:'var(--border)',color:'var(--text-secondary)'},
  primary:{background:mix('blue-500',10),borderColor:mix('blue-500',40),color:'var(--blue-400)'},
  ai:{background:mix('violet-950',40),borderColor:mix('violet-900',60),color:'var(--violet-300)'},
  success:{background:mix('emerald-500',15),borderColor:mix('emerald-500',30),color:'var(--emerald-400)'},
  danger:{background:mix('red-950',20),borderColor:mix('red-900',40),color:'var(--red-400)'},
  solid:{background:'var(--blue-600)',borderColor:'var(--blue-600)',color:'#fff'},
};
const H={default:{background:'var(--bg-card-hover)',color:'var(--text-primary)'},ghost:{background:'var(--bg-card)',color:'var(--text-primary)'},primary:{background:mix('blue-500',20)},ai:{background:mix('violet-950',70)},success:{background:mix('emerald-500',25)},danger:{background:mix('red-950',40)},solid:{background:'var(--blue-500)'}};
const S={sm:{padding:'5px 10px',fontSize:12,gap:6},md:{padding:'7px 12px',fontSize:13,gap:7},lg:{padding:'8px 14px',fontSize:14,gap:8}};
export function Button({variant='default',size='sm',icon=null,trailing=null,disabled=false,onClick,children,style}){
  const [h,setH]=React.useState(false);
  return <button disabled={disabled} onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{display:'inline-flex',alignItems:'center',justifyContent:'center',border:'1px solid',borderRadius:6,fontFamily:'var(--font-sans)',fontWeight:variant==='default'||variant==='ghost'?400:500,lineHeight:'18px',cursor:disabled?'default':'pointer',whiteSpace:'nowrap',opacity:disabled?0.4:1,transition:'background-color 150ms, color 150ms',...S[size],...V[variant],...(h&&!disabled?H[variant]:{}),...style}}>
    {icon}{children}{trailing}
  </button>;
}
