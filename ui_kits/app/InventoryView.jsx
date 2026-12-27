(()=>{
const {Icon,Badge,Button,Input,Select,FilterTabs,StatCard}=window.MissionControl_230c38;
const CATS=[['Battery','🔋','green',1],['Breakout','🔧','yellow',3],['Cable','🔗','zinc',3],['Camera','📷','rose',3],['Component','🧩','emerald',1],['Laptop','💻','blue',1],['Microcontroller','🌡️','orange',5],['SBC','🍓','red',1],['Storage','💾','violet',1],['Tablet','📱','sky',2]];
function Group({name,emoji,tone,count,open,onToggle}){
  const tz=tone==='zinc';const c=tz?'var(--text-primary)':`var(--${tone}-400)`;
  return <div style={{borderRadius:8,overflow:'hidden',border:'1px solid '+(tz?'var(--border)':`color-mix(in srgb, var(--${tone}-900) 30%, transparent)`),background:tz?'var(--bg-base)':`color-mix(in srgb, var(--${tone}-950) 15%, var(--bg-base))`}}>
    <button onClick={onToggle} style={{display:'flex',alignItems:'center',gap:10,width:'100%',padding:'12px 16px',background:'transparent',border:0,cursor:'pointer'}}>
      <span style={{fontSize:12}}>{emoji}</span><span style={{fontSize:12,fontWeight:600,textTransform:'uppercase',letterSpacing:'.02em',color:c}}>{name}</span><span style={{fontSize:11,color:c,opacity:.6}}>({count})</span>
      <span style={{marginLeft:'auto',color:c,display:'flex'}}><Icon name={open?'ChevronDown':'ChevronRight'} size={14}/></span></button>
    {open&&name==='Battery'&&<div className="animate-rise-in" style={{display:'flex',alignItems:'center',gap:16,padding:'14px 16px',background:'var(--bg-card)',borderTop:'1px solid var(--border-subtle)'}}>
      <span style={{fontSize:20}}>🔋</span>
      <div style={{flex:1,minWidth:0}}><div style={{display:'flex',alignItems:'center',gap:6,fontSize:14,fontWeight:500}}>18650 Li-ion cells <Icon name="Sparkles" size={12} color="var(--violet-400)"/></div><div style={{fontSize:11,color:'var(--text-muted)',marginTop:3,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>Battery · Various (Panasonic, Samsung SDI, LG Energy Solution, Sony/Murata, Molicel, etc.) 18650 · Battery case</div></div>
      <Badge tone="orange" size="md">Partial</Badge><span style={{fontSize:14,fontWeight:600,width:50,textAlign:'right'}}>×12</span><span style={{fontSize:14,color:'var(--text-muted)',width:50,textAlign:'right'}}>$60</span></div>}
  </div>;}
function InventoryView(){
  const [cat,setCat]=React.useState('all');const [open,setOpen]=React.useState({Battery:true});
  const cats=cat==='all'?CATS:CATS.filter(c=>c[0]===cat);
  return <div style={{flex:1,minWidth:0,overflowY:'auto'}}>
    <div style={{display:'flex',alignItems:'center',gap:8,padding:'20px 28px',borderBottom:'1px solid var(--border)',flexWrap:'wrap'}}>
      <div><div style={{display:'flex',alignItems:'center',gap:8,fontSize:18,fontWeight:600,letterSpacing:'-.025em'}}><Icon name="Boxes" size={17} color="var(--text-secondary)"/>Inventory</div><div style={{fontSize:13,color:'var(--text-secondary)',marginTop:4}}>21 items · 644 units · ~$1,112 est. value</div></div>
      <span style={{marginLeft:'auto',display:'flex',alignItems:'center',gap:4,fontSize:11,color:'var(--text-muted)',marginRight:4}}><Icon name="Clock" size={11}/>Synced just now</span>
      <Button size="md" icon={<Icon name="RefreshCw" size={13}/>}>Sync</Button>
      <Button size="md" variant="ai" icon={<Icon name="Bot" size={14}/>}>Research All (18)</Button>
      <Button size="md" variant="ai" icon={<Icon name="Sparkles" size={14}/>}>Build Ideas</Button>
      <Button size="md" icon={<Icon name="ListPlus" size={14}/>}>Bulk add</Button>
      <Button size="md" variant="primary" icon={<Icon name="Plus" size={14}/>}>Add item</Button>
    </div>
    <div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:16}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(130px,1fr))',gap:12}}>
        <StatCard icon={<Icon name="Hash" size={13}/>} label="Items" value="21"/><StatCard icon={<Icon name="Layers" size={13}/>} label="Total units" value="644"/><StatCard icon={<Icon name="DollarSign" size={13}/>} label="Est. value" value="$1,112" tone="green"/><StatCard icon={<Icon name="Boxes" size={13}/>} label="Categories" value="10"/><StatCard icon={<Icon name="Sparkles" size={13}/>} label="Working" value="5" tone="green"/><StatCard icon={<Icon name="Zap" size={13}/>} label="In operation" value="0"/>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:10,padding:'11px 16px',borderRadius:8,border:'1px solid color-mix(in srgb, var(--violet-900) 40%, transparent)',background:'color-mix(in srgb, var(--violet-950) 25%, var(--bg-base))',fontSize:13,color:'var(--violet-200)'}}><Icon name="Bot" size={14} color="var(--violet-400)"/>Let an agent fill this in<span style={{marginLeft:'auto',fontSize:10,color:'var(--text-muted)'}}>how</span></div>
      <div style={{display:'flex',gap:10}}><Input style={{flex:1}} icon="Search" placeholder="Search items, specs, tags..."/><Select value="All conditions" options={['All conditions','Working','Partial','Broken']}/></div>
      <FilterTabs variant="chip" value={cat} onChange={setCat} items={[{id:'all',label:'All'},...CATS.map(([n,e,,c])=>({id:n,label:n,count:c,icon:<span style={{fontSize:11}}>{e}</span>}))]}/>
      <div style={{display:'flex',flexDirection:'column',gap:8}}>{cats.map(([n,e,t,c])=><Group key={n} name={n} emoji={e} tone={t} count={c} open={!!open[n]} onToggle={()=>setOpen(o=>({...o,[n]:!o[n]}))}/>)}</div>
    </div>
  </div>;}
window.InventoryView=InventoryView;

})();
