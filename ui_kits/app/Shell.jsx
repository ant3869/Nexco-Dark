(()=>{
const {Icon,Kbd,CountBadge,Button}=window.MissionControl_230c38;
const NAV=[{label:'Work',items:[['home','Home','House'],['todos','To-Do','ListTodo',7],['tobuy','To-Buy','ShoppingCart'],['spend','Financials','Wallet'],['chats','Chats','MessageSquare'],['calendar','Calendar','Calendar']]},
{label:'Knowledge',items:[['docs','Docs','BookOpen'],['links','Links','Link'],['news','News','Newspaper'],['memory','Memory','Brain']]},
{label:'Build',items:[['projects','Projects','FolderKanban'],['inventory','Inventory','Package'],['ideas','Ideas','Lightbulb']]},
{label:'AI Ops',items:[['activity','Activity','Activity'],['usage','Usage','Radar'],['bench','Benchmarks','FlaskConical'],['evals','Evals','Target'],['health','Health','HeartPulse']]}];
function NavItem({id,label,icon,count,active,onClick}){const [h,setH]=React.useState(false);
  return <button onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:'flex',alignItems:'center',gap:10,width:'100%',padding:'5px 10px',minHeight:30,borderRadius:6,border:0,cursor:'pointer',textAlign:'left',background:active?'var(--bg-card-hover)':h?'var(--bg-card)':'transparent',color:active||h?'var(--text-primary)':'var(--text-secondary)'}}>
    <span style={{display:'flex',color:active?'var(--text-primary)':h?'var(--text-secondary)':'var(--text-muted)'}}><Icon name={icon} size={15}/></span>
    <span style={{flex:1,fontSize:14,fontWeight:500,lineHeight:1}}>{label}</span>
    {count?<CountBadge count={count}/>:null}{active&&<Icon name="ChevronRight" size={12} color="var(--text-muted)"/>}
  </button>;}
function Sidebar({view,onNav}){
  return <aside style={{width:200,flexShrink:0,display:'flex',flexDirection:'column',background:'var(--bg-surface)',borderRight:'1px solid var(--border)'}}>
    <div style={{display:'flex',alignItems:'center',gap:8,height:56,padding:'0 8px',borderBottom:'1px solid var(--border)'}}>
      <img src="../../assets/icon.png" style={{width:36,height:36,objectFit:'contain'}}/>
      <div style={{flex:1,minWidth:0}}><div style={{fontSize:14,fontWeight:600,letterSpacing:'-.025em'}}>Nexco</div><div style={{fontSize:10,fontFamily:'var(--font-mono)',color:'var(--text-muted)'}}>v0.17.0</div></div>
      <span style={{color:'var(--text-muted)',display:'flex'}}><Icon name="ChevronLeft" size={14}/></span>
    </div>
    <nav style={{flex:1,overflowY:'auto',padding:'6px',display:'flex',flexDirection:'column',gap:2}}>
      {NAV.map((s,i)=><div key={s.label} style={{display:'flex',flexDirection:'column',gap:2}}>
        {i>0&&<div style={{margin:'4px 8px',borderTop:'1px solid var(--border)'}}></div>}
        <span style={{padding:'4px 8px 2px',fontSize:10,fontWeight:600,textTransform:'uppercase',letterSpacing:'.05em',color:'var(--text-muted)'}}>{s.label}</span>
        {s.items.map(([id,l,ic,c])=><NavItem key={id} id={id} label={l} icon={ic} count={c} active={view===id} onClick={()=>onNav(id)}/>)}
      </div>)}
    </nav>
    <div style={{borderTop:'1px solid var(--border)',padding:6}}><NavItem label="Settings" icon="Settings"/></div>
  </aside>;}
function TopBar({title}){
  return <header style={{display:'flex',alignItems:'center',justifyContent:'space-between',height:48,padding:'0 20px',borderBottom:'1px solid var(--border)',background:'var(--bg-surface)',flexShrink:0}}>
    <span style={{fontSize:14,fontWeight:600}}>{title}</span>
    <div style={{display:'flex',gap:8,alignItems:'center'}}>
      <span style={{display:'flex',gap:6,padding:'7px 8px',borderRadius:6,border:'1px solid color-mix(in srgb, var(--red-900) 40%, transparent)',background:'color-mix(in srgb, var(--red-950) 20%, transparent)'}}>{[0,1,2].map(i=><span key={i} style={{width:8,height:8,borderRadius:9,background:'var(--red-500)'}}></span>)}</span>
      <Button icon={<Icon name="Plus" size={13}/>} trailing={<Kbd>^T</Kbd>}>To-do</Button>
      <Button icon={<Icon name="Search" size={13}/>} trailing={<Kbd>⌘K</Kbd>}>Search</Button>
      <Button icon={<Icon name="Pause" size={13}/>}>Pause</Button>
    </div>
  </header>;}
function HubTabs({tabs,value,onChange}){
  return <div style={{display:'flex',gap:4,padding:'0 20px',borderBottom:'1px solid var(--border)',background:'var(--bg-base)'}}>
    {tabs.map(([id,l,ic])=>{const a=id===value;return <button key={id} onClick={()=>onChange(id)} style={{display:'flex',alignItems:'center',gap:7,padding:'11px 14px',border:0,borderBottom:'2px solid '+(a?'var(--text-primary)':'transparent'),marginBottom:-1,background:'transparent',cursor:'pointer',fontSize:14,fontWeight:a?600:400,color:a?'var(--text-primary)':'var(--text-muted)'}}><Icon name={ic} size={14}/>{l}</button>})}
  </div>;}
Object.assign(window,{Sidebar,TopBar,HubTabs});

})();
