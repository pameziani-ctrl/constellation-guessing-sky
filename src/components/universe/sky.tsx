import { useRef } from 'react';
import { TransformWrapper, TransformComponent, type ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { seeded, starPoints, type Constellation, type Discovery } from '@/lib/universe';

export function StarMark({className=''}:{className?:string}) { return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 1L19 12L30 16L19 20L16 31L12 20L1 16L12 12Z" fill="currentColor"/><path d="M27 2L28 6L32 7L28 8L27 12L26 8L22 7L26 6Z" fill="currentColor" opacity=".5"/></svg>; }

export function Sky({stories,discoveries,mode,selected,onSelect,onOpen,motion}:{stories:Constellation[];discoveries:Discovery[];mode:'welcome'|'explore'|'create';selected:number[];onSelect:(id:number)=>void;onOpen:(s:Constellation)=>void;motion:boolean}) {
 const controls = useRef<ReactZoomPanPinchRef>(null);
 const interactive = mode !== 'welcome';
 const paths = stories.map(s => ({...s,coords:s.points.map(id=>starPoints[id]).filter(p=>!!p)}));
 const svg = <svg className="sky-svg" viewBox="0 0 1400 900" preserveAspectRatio={mode==='welcome'?'xMidYMid slice':'none'} role="group" aria-label="Night sky">
 <defs><filter id="star-glow" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="3"/></filter><radialGradient id="star-halo"><stop stopColor="var(--primary)" stopOpacity=".4"/><stop offset="1" stopColor="var(--primary)" stopOpacity="0"/></radialGradient></defs>
 {Array.from({length:650},(_,i)=><circle key={i} cx={seeded(i+180)*1400} cy={seeded(i+1000)*900} r={.45+seeded(i+90)*1.05} className={motion && i%4===0?'twinkle':''} style={{animationDelay:`${seeded(i)*-8}s`,opacity:.17+seeded(i+80)*.6}} fill={i%3===0?'var(--primary)':'var(--foreground)'}/>)}
 {paths.map(s => { const found=discoveries.some(d=>d.constellation_id===s.id); const first=s.coords[0]; return <g key={s.id} className={`constellation ${found?'discovered':''} ${interactive?'interactive':''}`} role={mode==='explore'?'button':undefined} tabIndex={mode==='explore'?0:undefined} aria-label={mode==='explore'?`Open ${s.name}`:undefined} onClick={()=>mode==='explore' && onOpen(s)} onKeyDown={e=>{if(mode==='explore'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onOpen(s);}}}>
 <polyline points={s.coords.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="1" opacity={found?.9:.28}/>
 {mode==='explore'&&<polyline points={s.coords.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="transparent" strokeWidth="28"/>}
 {s.coords.map(p=><g key={p.id}><circle cx={p.x} cy={p.y} r="12" fill="url(#star-halo)"/><circle cx={p.x} cy={p.y} r="3" fill="currentColor"/><path d={`M${p.x-7},${p.y}h14 M${p.x},${p.y-7}v14`} stroke="currentColor" strokeWidth=".6"/></g>)}
 {first && <text x={first.x-5} y={first.y-22} className="constellation-label">{s.name.toUpperCase()}{found?' · DISCOVERED':''}</text>}
 </g>;})}
 {mode==='create'&& <polyline points={selected.map(id=>starPoints[id]).filter(p=>!!p).map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="var(--primary)" strokeWidth="1.5"/>}
 {starPoints.map(p=>{const active=selected.includes(p.id);return <g key={p.id} role={mode==='create'?'button':undefined} tabIndex={mode==='create'?0:undefined} aria-label={mode==='create'?`${active?'Deselect':'Select'} star ${p.id+1}`:undefined} className={mode==='create'?'selectable-star':''} onClick={()=>mode==='create'&&onSelect(p.id)} onKeyDown={e=>{if(mode==='create'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onSelect(p.id);}}}>
 <circle cx={p.x} cy={p.y} r={mode==='create'?16:0} fill="transparent"/><circle cx={p.x} cy={p.y} r={active?17:9} fill="url(#star-halo)"/><circle cx={p.x} cy={p.y} r={active?3.5:1.7} fill={active?'var(--foreground)':'var(--primary)'} />{active&&<circle cx={p.x} cy={p.y} r="8" stroke="var(--primary)" strokeWidth=".7" fill="none"/>}
 </g>;})}
 </svg>;
 return <div className={`sky ${motion?'':'still'}`}><div className="nebula"/><div className="sky-floor"/>{motion&&<><div className="shooting-star"/><div className="shooting-star second"/></>}
 {interactive?<><TransformWrapper ref={controls} minScale={1} maxScale={3} wheel={{step:.04}} doubleClick={{disabled:true}} panning={{excluded:['selectable-star','constellation']}}><TransformComponent wrapperClass="sky-transform" contentClass="sky-transform-content">{svg}</TransformComponent></TransformWrapper><div className="zoom-controls"><button aria-label="Zoom in" onClick={()=>controls.current?.zoomIn(.2)}><Plus size={16}/></button><button aria-label="Zoom out" onClick={()=>controls.current?.zoomOut(.2)}><Minus size={16}/></button><button aria-label="Reset sky view" onClick={()=>controls.current?.resetTransform()}><RotateCcw size={14}/></button></div></>:svg}
 <svg className="mountains" viewBox="0 0 1400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50L50 61L95 48L149 75L211 68L266 85L345 77L407 89L450 82L514 95L600 85L690 96L780 91L845 80L922 89L1000 64L1071 76L1130 58L1192 67L1251 35L1310 52L1400 26V100H0Z" fill="var(--mountain)"/><path d="M0 70L80 84L163 77L243 94L354 89L483 99L620 94L760 99L892 94L1010 87L1120 90L1200 77L1320 86L1400 67V100H0Z" fill="var(--background)"/></svg>
 </div>;
}
