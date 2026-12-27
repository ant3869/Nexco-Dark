(()=>{
const {Icon,Badge,Button,Input,Select,FilterTabs,ToggleGroup}=window.MissionControl_230c38;
const SEV={critical:['red','Critical'],high:['orange','High'],medium:['amber','Medium'],low:['zinc','Low']};
const TODOS=[
 {id:1,t:'Replaced expired drivers license',s:'critical',r:true,ago:'5d ago'},
 {id:2,t:'Jeep Compass Oil Change',s:'critical',r:true,ago:'4d ago'},
 {id:3,t:'Decide what stays and what goes for the house move',s:'high',r:true,ago:'2d ago',research:{summary:'Sorting possessions before a move reduces packing time, lowers transportation costs, and ensures a cleaner start in your new home. By applying structured decision rules like the 4-box method and leveraging local Bentonville donation and hauling services, you can rapidly offload unwanted items without getting bogged down.',steps:['Tackle one room at a time using the 4-box method: Keep, Sell, Donate, and Trash.','Apply the 6-Month Rule to clothing and miscellaneous items: if it hasn\'t been used in six months, let it go.','Measure bulky furniture against your new home\'s floor plan to immediately eliminate items that will not fit.','Take gently used clothing and furniture to local charities like Helping Hands or Habitat ReStore in Bentonville.','Book a local junk hauler to do a final sweep of any broken or un-donatable debris before moving day.'],links:['Helping Hands Thrift Store (Bentonville)','Habitat For Humanity Northwest Arkansas ReStore','WeCycle Junk Removal (Bentonville)','Junk King Northwest Arkansas'],facts:[['Sorting_Framework','4-Box Method (Keep, Sell, Donate, Trash)'],['Decision_Rule','6-Month Rule (Discard if unused for 6 months)'],['Habitat_ReStore_Location','1212 N Walton Blvd, Bentonville'],['Junk_Removal_Cost','$100 - $600 depending on volume']]}},
 {id:4,t:'Prepare outstanding debt notices',s:'medium',r:false,ago:'3d ago'},
 {id:5,t:'Find a soccer club in/near Bentonville that exceeds BPR Soccer in scope.',s:'medium',r:true,ago:'3d ago',research:{summary:'Sporting Arkansas and Prodigy FC are the top competitive soccer clubs located directly in Bentonville that offer advanced academy pathways exceeding the recreational scope of Bentonville Parks & Recreation (BPR). For a player born in 2018, the appropriate transition is to a U9 Academy program.',steps:['Register Miles for Sporting Arkansas Academy evaluations, which are free to attend and cover 2016-2019 birth years.','Review Prodigy FC\'s competitive program as a strong, locally-based alternative in Bentonville.','Look into Arkansas Comets FC in nearby Springdale.','Email the club directors to confirm practice locations, travel commitments, and season deadlines before committing.'],links:['Sporting Arkansas - Tryouts & Evaluations','Prodigy FC - Competitive Programs','Arkansas Comets FC - Springdale'],facts:[['Target Age Group','U9 Academy (for 2018 birth year)'],['Sporting AR Evaluations','Free to attend'],['Prodigy FC Status','Local Bentonville nonprofit competitive club']]}},
 {id:6,t:'Setup divorce recovery plan',s:'medium',r:true,ago:'1d ago'},
 {id:7,t:'Fix Jeep Radio Display (rear camera related)',s:'low',r:false,ago:'6h ago'}];
function Check({done,onClick,size=18}){return <button onClick={onClick} style={{width:size,height:size,borderRadius:99,border:'1.5px solid '+(done?'var(--emerald-400)':'var(--text-muted)'),background:done?'color-mix(in srgb, var(--emerald-500) 20%, transparent)':'transparent',cursor:'pointer',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',color:'var(--emerald-400)'}}>{done&&<Icon name="Check" size={11}/>}</button>}
const lbl={fontSize:11,fontWeight:600,textTransform:'uppercase',letterSpacing:'.05em',color:'var(--text-muted)',margin:'14px 0 6px'};
function Research({r}){const [src,setSrc]=React.useState('OpenClaw');
  return <div className="animate-rise-in" style={{borderRadius:8,border:'1px solid color-mix(in srgb, var(--violet-900) 40%, transparent)',background:'color-mix(in srgb, var(--violet-950) 25%, var(--bg-surface))',padding:16}}>
    <div style={{display:'flex',alignItems:'center',gap:8}}><Icon name="Sparkles" size={15} color="var(--violet-400)"/><span style={{fontSize:14,fontWeight:500,color:'var(--violet-200)'}}>Research</span><span style={{marginLeft:'auto',display:'flex',alignItems:'center',gap:10}}><ToggleGroup options={['OpenClaw','Hermes']} value={src} onChange={setSrc}/><span style={{fontSize:11,color:'var(--violet-400)',cursor:'pointer'}}>re-run</span></span></div>
    <p style={{fontSize:13,lineHeight:1.75,color:'var(--text-secondary)',marginTop:12}}>{r.summary}</p>
    <div style={lbl}>Suggested steps</div>
    <ol style={{fontSize:13,lineHeight:1.55,color:'var(--text-primary)',opacity:.85,listStyle:'none'}}>{r.steps.map((s,i)=><li key={i}>{i+1}. {s}</li>)}</ol>
    <div style={lbl}>Links</div>
    <div style={{display:'flex',flexDirection:'column',gap:6}}>{r.links.map(l=><a key={l} href="#" onClick={e=>e.preventDefault()} style={{display:'flex',alignItems:'center',gap:6,fontSize:14,fontWeight:500}}><Icon name="ExternalLink" size={13}/>{l}</a>)}</div>
    <div style={lbl}>Key facts</div>
    <div style={{borderRadius:8,border:'1px solid var(--border)',overflow:'hidden'}}>{r.facts.map(([k,v],i)=><div key={k} style={{display:'grid',gridTemplateColumns:'150px 1fr',gap:8,padding:'9px 14px',fontSize:12,background:i%2?'var(--bg-base)':'var(--bg-surface)'}}><span style={{color:'var(--text-muted)',overflow:'hidden',textOverflow:'ellipsis'}}>{k}</span><span style={{color:'var(--text-primary)',opacity:.85}}>{v}</span></div>)}</div>
  </div>;}
function Drawer({item,onClose,onToggle}){
  return <aside key={item.id} className="animate-drawer-in" style={{flex:'0 1 440px',minWidth:300,borderLeft:'1px solid var(--border)',background:'var(--bg-surface)',display:'flex',flexDirection:'column',overflowY:'auto'}}>
    <div style={{display:'flex',gap:12,alignItems:'flex-start',padding:'20px 20px 16px',borderBottom:'1px solid var(--border)'}}><Check done={item.done} onClick={onToggle} size={20}/><div style={{flex:1,fontSize:16,fontWeight:600,lineHeight:1.4,textDecoration:item.done?'line-through':'none'}}>{item.t}</div><button onClick={onClose} style={{background:'none',border:0,color:'var(--text-muted)',cursor:'pointer'}}><Icon name="X" size={16}/></button></div>
    <div style={{padding:20,display:'flex',flexDirection:'column',gap:16}}>
      <div style={{display:'flex',gap:6,alignItems:'center'}}><Badge tone={SEV[item.s][0]} variant="tint">{SEV[item.s][1]}</Badge><Badge tone="zinc">Short term</Badge><span style={{marginLeft:'auto',fontSize:11,color:'var(--text-muted)'}}>{item.ago}</span></div>
      {item.research?<Research r={item.research}/>:<Button variant="ai" size="md" icon={<Icon name="Sparkles" size={14}/>} style={{alignSelf:'flex-start'}}>Research with OpenClaw</Button>}
      <div style={{display:'flex',gap:8,paddingTop:16,borderTop:'1px solid var(--border)'}}><Button size="md" variant="ghost" icon={<Icon name="Pencil" size={14}/>}>Edit</Button><Button size="md" variant="danger" icon={<Icon name="Trash2" size={14}/>}>Delete</Button></div>
    </div>
  </aside>;}
function TodoView(){
  const [items,setItems]=React.useState(TODOS);const [sel,setSel]=React.useState(5);const [tab,setTab]=React.useState('open');const [q,setQ]=React.useState('');const [pri,setPri]=React.useState('Medium');
  const open=items.filter(i=>!i.done);const shown=tab==='done'?items.filter(i=>i.done):open;
  const toggle=id=>setItems(xs=>xs.map(x=>x.id===id?{...x,done:!x.done}:x));
  const add=()=>{if(!q.trim())return;const id=Date.now();setItems(xs=>[{id,t:q.trim(),s:pri.toLowerCase(),r:false,ago:'just now'},...xs]);setQ('');setSel(id)};
  const cur=items.find(i=>i.id===sel);
  return <div style={{display:'flex',flex:1,minHeight:0}}>
    <div style={{flex:1,minWidth:0,display:'flex',flexDirection:'column',overflowY:'auto',overflowX:'hidden'}}>
      <div style={{display:'flex',alignItems:'center',gap:12,padding:'20px 24px',borderBottom:'1px solid var(--border)'}}><Icon name="ListTodo" size={18} color="var(--emerald-400)"/><span style={{fontSize:18,fontWeight:600,letterSpacing:'-.025em'}}>To-Do</span><Badge tone="emerald" variant="tint" shape="pill" size="md">{open.length} open</Badge><Button size="md" icon={<Icon name="RefreshCw" size={13}/>} style={{marginLeft:'auto'}}>Refresh</Button></div>
      <div style={{padding:'14px 24px',display:'flex',flexDirection:'column',gap:12}}>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}><Input size="lg" style={{flex:'1 1 220px'}} value={q} onChange={setQ} placeholder='Add a to-do… ("renew passport tomorrow !high @long")'/><Select value={pri} onChange={setPri} options={['Low','Medium','High','Critical']}/><Select value="Short" options={['Short','Long']}/><Button size="md" variant="success" onClick={add} icon={<Icon name="Plus" size={14}/>}>Add</Button></div>
        <FilterTabs value={tab} onChange={setTab} items={[{id:'open',label:'Open',count:open.length},{id:'short',label:'Short term',count:open.length},{id:'long',label:'Long term',count:0},{id:'done',label:'Done',count:items.length-open.length}]}/>
      </div>
      <div style={{borderTop:'1px solid var(--border)'}}>{shown.map(i=>{const a=i.id===sel;return <div key={i.id} onClick={()=>setSel(i.id)} style={{display:'flex',alignItems:'center',gap:12,padding:'14px 16px',background:a?'var(--bg-card-hover)':'var(--bg-card)',borderBottom:'1px solid var(--border-subtle)',cursor:'pointer'}}>
        <span onClick={e=>e.stopPropagation()}><Check done={i.done} onClick={()=>toggle(i.id)}/></span>
        <span style={{flex:1,fontSize:16,color:i.done?'var(--text-muted)':'var(--text-primary)',textDecoration:i.done?'line-through':'none'}}>{i.t}</span>
        <Badge tone={SEV[i.s][0]} variant="tint">{SEV[i.s][1]}</Badge>
        <span style={{width:16,display:'flex'}}>{i.r&&<Icon name="Sparkles" size={14} color="var(--violet-400)"/>}</span></div>})}</div>
    </div>
    {cur&&<Drawer item={cur} onClose={()=>setSel(null)} onToggle={()=>toggle(cur.id)}/>}
  </div>;}
window.TodoView=TodoView;

})();
