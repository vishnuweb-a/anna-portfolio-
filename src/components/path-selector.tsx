'use client'
import {useState} from 'react'
import {paths} from '@/content'
import {ArrowUpRight} from 'lucide-react'
import {Button} from './ui/button'
export function PathSelector(){const [active,setActive]=useState(0);const p=paths[active];return <section className="path-section" id="find-your-path"><div className="shell path-grid"><div><div className="section-kicker"><span>01 / FIND YOUR PATH</span></div><h2 className="display section-title">WHAT BRINGS<br/>YOU HERE?</h2><div className="path-options" role="group" aria-label="What brings you here?">{paths.map((item,i)=><button key={item.label} onClick={()=>setActive(i)} aria-pressed={active===i}><span className="mono">0{i+1}</span>{item.label}<ArrowUpRight size={16}/></button>)}</div></div><div className="path-panel" aria-live="polite"><span className="mono">YOUR PATH / 0{active+1}</span><h3>{p.title}</h3><p>{p.desc}</p><Button asChild variant="outline"><a href={'/'+p.slug+'/'}>Explore this path <ArrowUpRight size={16}/></a></Button></div></div></section>}
