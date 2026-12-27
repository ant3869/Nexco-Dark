import React from 'react';
import {Icon} from '../core/Icon.jsx';
/** Data table in a bordered card. Click headers to sort (asc → desc → off). columns: {key,label,align,width,mono,muted,render,sortable,sortValue}. */
export function Table({columns=[],rows=[],rowKey='id',onRowClick,dense=false,sortable=true,empty='No rows',maxHeight,style}){
  const [sort,setSort]=React.useState(null);const [hv,setHv]=React.useState(null);
  const data=React.useMemo(()=>{if(!sort)return rows;const c=columns.find(c=>c.key===sort.key);const g=c&&c.sortValue?c.sortValue:r=>r[sort.key];return [...rows].sort((a,b)=>{const x=g(a),y=g(b);return (x>y?1:x<y?-1:0)*sort.dir})},[rows,sort,columns]);
  const pad=dense?'7px 12px':'10px 12px';
  return <div style={{border:'1px solid var(--border)',borderRadius:12,overflow:'auto',maxHeight,background:'var(--bg-card)',...style}}>
    <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,fontFamily:'var(--font-sans)'}}>
      <thead><tr>{columns.map(c=>{const s=sort&&sort.key===c.key;const can=sortable&&c.sortable!==false;
        return <th key={c.key} onClick={can?()=>setSort(s?(sort.dir===1?{key:c.key,dir:-1}:null):{key:c.key,dir:1}):undefined}
          style={{position:'sticky',top:0,zIndex:1,textAlign:c.align||'left',width:c.width,padding:pad,fontSize:10,fontWeight:600,letterSpacing:'.05em',textTransform:'uppercase',whiteSpace:'nowrap',userSelect:'none',cursor:can?'pointer':'default',color:s?'var(--text-primary)':'var(--text-secondary)',background:'var(--bg-surface)',boxShadow:'inset 0 -1px 0 var(--border)'}}>
          <span style={{display:'inline-flex',alignItems:'center',gap:4}}>{c.label}{s&&<Icon name={sort.dir===1?'ChevronUp':'ChevronDown'} size={11}/>}</span></th>})}</tr></thead>
      <tbody>{data.length===0?<tr><td colSpan={columns.length} style={{padding:24,textAlign:'center',fontSize:12,color:'var(--text-muted)'}}>{empty}</td></tr>:
        data.map((r,i)=>{const k=r[rowKey]??i;
          return <tr key={k} onMouseEnter={()=>setHv(k)} onMouseLeave={()=>setHv(null)} onClick={onRowClick?()=>onRowClick(r):undefined} style={{background:hv===k?'var(--bg-card-hover)':'transparent',cursor:onRowClick?'pointer':'default',transition:'background-color 150ms'}}>
            {columns.map(c=><td key={c.key} style={{padding:pad,textAlign:c.align||'left',borderTop:i?'1px solid var(--border-subtle)':'none',whiteSpace:'nowrap',fontVariantNumeric:'tabular-nums',fontFamily:c.mono?'var(--font-mono)':'inherit',fontSize:c.mono?12:13,color:c.muted?'var(--text-secondary)':'var(--text-primary)'}}>{c.render?c.render(r):r[c.key]}</td>)}
          </tr>})}</tbody>
    </table>
  </div>;
}
