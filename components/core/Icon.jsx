import React from 'react';
/** Renders a Lucide icon by PascalCase name. Requires the Lucide UMD script on the page (window.lucide). */
export function Icon({name,size=14,strokeWidth=2,color='currentColor',style,...rest}){
  const node=(typeof window!=='undefined'&&window.lucide&&window.lucide.icons)?window.lucide.icons[name]:null;
  let kids=[];
  if(node){kids=node[0]==='svg'?node[2]||[]:node;}
  return React.createElement('svg',{xmlns:'http://www.w3.org/2000/svg',width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:color,strokeWidth,strokeLinecap:'round',strokeLinejoin:'round',style:{flexShrink:0,display:'block',...style},'aria-hidden':true,...rest},
    kids.map(([t,a],i)=>React.createElement(t,{key:i,...a})));
}
