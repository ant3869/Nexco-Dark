(()=>{
const {Icon,Badge,Button,Tag,CountBadge,LiveBadge}=window.MissionControl_230c38;
const PRI={urgent:['red','Urgent'],high:['amber','High'],medium:['blue','Medium']};
const COLS=[{id:'active',label:'Active Missions',tone:'blue',live:true},{id:'queue',label:'Queue',tone:null},{id:'blocked',label:'Blocked',tone:'red'},{id:'done',label:'Completed',tone:'green'}];
const TASKS=[
 {id:1,col:'active',p:'high',t:'Review and merge pipeline route PR',d:'Check the new pipeline stages logic and confirm token aggregation is correct.',tags:['backend','review'],agent:'Claude',proj:'Mission Control'},
 {id:2,col:'active',p:'medium',t:'Add dark mode support to Office view',d:'Ensure all integration cards respect the dark theme CSS variables.',tags:['frontend','ui'],agent:'Claude',proj:'Mission Control'},
 {id:3,col:'queue',p:'urgent',t:'Call House Realtor',d:'Call about potential house buying venture, contacts provided by renting realtor.',tags:['house','realtor','lease up','phone call','move','house hunt','buy']},
 {id:4,col:'queue',p:'medium',t:'Install CLI-Anything',d:'Install CLI-Anything across A.I platforms.',tags:['github','repo','install','skill']},
 {id:5,col:'blocked',p:'urgent',t:'Google OAuth refresh token expired',d:'Token stored in .env has expired. Need to re-authorise via /api/auth/google.',tags:['auth','bug'],proj:'Mission Control'}];
function TaskCard({t,onMove}){const [h,setH]=React.useState(false);const blocked=t.col==='blocked';
  return <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{background:h?'var(--bg-card-hover)':'var(--bg-card)',border:'1px solid '+(blocked?'color-mix(in srgb, var(--red-900) 30%, transparent)':'var(--border)'),borderRadius:8,padding:16,display:'flex',flexDirection:'column',gap:10,opacity:blocked?.8:1,transition:'background-color 150ms'}}>
    <div><Badge tone={PRI[t.p][0]} dot weight={600}>{PRI[t.p][1]}</Badge></div>
    <div style={{fontSize:14,fontWeight:600,display:'flex',gap:6,alignItems:'center',color:blocked?'var(--text-secondary)':'var(--text-primary)'}}>{blocked&&<Icon name="AlertCircle" size={14} color="var(--red-400)"/>}{t.t}</div>
    <div style={{fontSize:12,lineHeight:1.6,color:'var(--text-muted)'}}>{t.d}</div>
    <div style={{display:'flex',flexWrap:'wrap',gap:6}}>{t.tags.map(x=><Tag key={x}>{x}</Tag>)}</div>
    <div style={{display:'flex',alignItems:'center',gap:8,fontSize:12,color:'var(--text-muted)',marginTop:2}}>
      {t.agent?<><span style={{width:16,height:16,borderRadius:99,background:'linear-gradient(135deg,var(--violet-500),var(--blue-500))',color:'#fff',fontSize:10,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center'}}>C</span>{t.agent}</>:<i>Unassigned</i>}
      <span style={{marginLeft:'auto'}}>{t.proj}</span></div>
    {h&&t.col!=='done'&&<div style={{display:'flex',gap:10,fontSize:10}}>{t.col!=='active'&&<a href="#" onClick={e=>{e.preventDefault();onMove(t.id,'active')}}>Start</a>}<a href="#" style={{color:'var(--green-400)'}} onClick={e=>{e.preventDefault();onMove(t.id,'done')}}>Complete</a>{t.col!=='blocked'&&<a href="#" style={{color:'var(--red-400)'}} onClick={e=>{e.preventDefault();onMove(t.id,'blocked')}}>Block</a>}</div>}
  </div>;}
function TasksView(){
  const [tasks,setTasks]=React.useState(TASKS);const move=(id,col)=>setTasks(xs=>xs.map(x=>x.id===id?{...x,col}:x));
  const n=c=>tasks.filter(t=>t.col===c).length;
  return <div style={{flex:1,minWidth:0,display:'flex',flexDirection:'column',overflow:'auto'}}>
    <div style={{display:'flex',alignItems:'center',padding:'20px 28px',borderBottom:'1px solid var(--border)'}}>
      <div><div style={{fontSize:18,fontWeight:600,letterSpacing:'-.025em'}}>Tasks</div><div style={{fontSize:14,color:'var(--text-secondary)',marginTop:4}}><span style={{color:'var(--blue-400)'}}>{n('active')} active</span> · <span style={{color:'var(--red-400)'}}>{n('blocked')} blocked</span> · {n('queue')} queued · {n('done')} done</div></div>
      <div style={{marginLeft:'auto',display:'flex',gap:8}}><Button size="md" variant="ghost" icon={<Icon name="ChevronDown" size={14}/>}>Hide completed</Button><Button size="md" icon={<Icon name="Plus" size={14}/>}>New Task</Button></div>
    </div>
    <div style={{display:'flex',gap:14,padding:'20px 28px',alignItems:'flex-start'}}>
      {COLS.map(c=><div key={c.id} style={{flex:1,minWidth:240,borderRadius:12,border:'1px solid '+(c.tone?`color-mix(in srgb, var(--${c.tone}-900) 40%, transparent)`:'var(--border)'),background:'color-mix(in srgb, var(--bg-surface) 40%, transparent)',minHeight:420}}>
        <div style={{display:'flex',alignItems:'center',gap:8,padding:'14px 18px',borderBottom:'1px solid var(--border)'}}><span style={{fontSize:14,fontWeight:600,color:c.tone?`var(--${c.tone}-400)`:'var(--text-muted)'}}>{c.label}</span><CountBadge count={n(c.id)} tone="neutral"/>{c.live&&<LiveBadge style={{marginLeft:'auto'}}/>}</div>
        <div style={{padding:14,display:'flex',flexDirection:'column',gap:10}}>{tasks.filter(t=>t.col===c.id).map(t=><TaskCard key={t.id} t={t} onMove={move}/>)}{n(c.id)===0&&<div style={{textAlign:'center',fontSize:11,color:'var(--text-muted)',padding:'50px 0'}}>No tasks</div>}</div>
      </div>)}
    </div>
  </div>;}
window.TasksView=TasksView;

})();
