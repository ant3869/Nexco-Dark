import React from 'react';
/** Universal container: bg-card, 1px border, rounded-xl. Optional tone tints the border (kanban columns, research panels). */
export function Card({children,padding=16,interactive=false,tone=null,toneFill=false,radius=12,style,onClick}){
  const [h,setH]=React.useState(false);
  const border=tone?`color-mix(in srgb, var(--${tone}-900) 40%, transparent)`:'var(--border)';
  const bg=tone&&toneFill?`color-mix(in srgb, var(--${tone}-950) 25%, var(--bg-card))`:(interactive&&h?'var(--bg-card-hover)':'var(--bg-card)');
  return <div onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{background:bg,border:`1px solid ${border}`,borderRadius:radius,padding,cursor:interactive?'pointer':'default',transition:'background-color 150ms',...style}}>{children}</div>;
}
