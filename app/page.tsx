import {ArrowUpRight} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {PathSelector} from '@/components/path-selector'
import {ServiceCards,VentureCards,EssayCards} from '@/components/cards'
import {profile,chapters} from '@/content'
export default function Home(){return <>
<section className="hero"><div className="shell hero-inner">
<h1 className="sr-only">{profile.name} — Film, IP and Business Strategist</h1>
<div className="hero-stage">
<div className="hero-type" aria-hidden="true"><div className="hero-title display" data-hero><span>STORY<i>.</i></span><span>STRATEGY<i>.</i></span></div></div>
<div className="hero-light" aria-hidden="true"/>
<div className="hero-figure-wrap"><div className="hero-figure" data-hero><img src="/images/portrait-cutout-720.webp" srcSet="/images/portrait-cutout-480.webp 480w, /images/portrait-cutout-720.webp 720w, /images/portrait-cutout-996.webp 996w" sizes="(max-width: 760px) 80vw, (max-width: 1000px) 58vw, 520px" alt="Portrait of Vaibhavi Mithraa M" width={996} height={1322} fetchPriority="high"/></div></div>
<div className="hero-intro" data-hero><span className="mono">THE PERSON BEHIND THE STRATEGY</span><h2>VAIBHAVI<br/>MITHRAA M.</h2><p>{'Film Strategist · IP Consultant · Business Strategist'}</p><a className="text-link" href="/collaborate/">Let's collaborate <ArrowUpRight size={17}/></a></div>
</div>
<div className="hero-bottom"><div className="hero-actions" data-hero><Button asChild size="lg"><a href="/film-strategy/">Explore film & IP <ArrowUpRight size={17}/></a></Button><Button asChild variant="outline" size="lg"><a href="/business-advisory/">Business advisory <ArrowUpRight size={17}/></a></Button></div></div>
</div></section>
{/* 4 copies, track shifts by one copy (-25%) per loop, so the strip stays full up to ~3x one copy's width */}
<div className="ticker" aria-hidden="true"><div className="ticker-track">{[0,1,2,3].map(i=><div key={i} className="ticker-group">STORY DEVELOPMENT <b/> FILM STRATEGY <b/> INTELLECTUAL PROPERTY <b/> GLOBAL MARKETS <b/> BUSINESS GROWTH <b/></div>)}</div></div>
<PathSelector/>
<section className="section shell" id="expertise"><div className="section-kicker"><span>02 / THE WORK</span><a href="/work/">VIEW ALL EXPERTISE <ArrowUpRight size={15}/></a></div><div className="heading-row"><h2 className="display section-title">MANY WORLDS.<br/>ONE PURPOSE.</h2><p>Creative vision, commercial discipline and the systems that bring them together.</p></div><ServiceCards/><p className="small-note">Capability areas, not a list of verified client credits. Project case studies will follow after approval.</p></section>
<section className="story-band"><div className="shell story-layout"><div className="story-intro" data-reveal><div className="section-kicker"><span>03 / THE JOURNEY</span></div><h2 className="display section-title">THE UNSEEN<br/>WORK.</h2><p className="editorial">Every story needs belief.<br/>Every ambitious idea needs a system.</p><p>Across finance, live events, writing and cinema, the common thread is the bridge between ideas and the people who make them real.</p><Button asChild variant="outline"><a href="/story/">Read the full story <ArrowUpRight size={18}/></a></Button></div><div className="story-list">{[1,2,3,6,7,9].map(index=><a href={'/story/#chapter-'+(index+1)} key={index}><span className="mono">{String(index+1).padStart(2,'0')}</span><div><h3>{chapters[index][0]}</h3><p>{chapters[index][1]}</p></div><ArrowUpRight size={19}/></a>)}</div></div></section>
<section className="section shell"><div className="section-kicker"><span>04 / VENTURES</span><a href="/ventures/">THE ECOSYSTEM <ArrowUpRight size={15}/></a></div><div className="heading-row"><h2 className="display section-title">BUILT FOR<br/>WHAT'S NEXT.</h2><p>Two distinct venture directions, connected by a belief in stories, craft and opportunity.</p></div><VentureCards/></section>
<section className="quote-band"><div className="shell quote-inner"><blockquote>“I connect the creative instinct behind a story with the systems, partnerships and market strategy that help it travel.”</blockquote><span className="mono">— VAIBHAVI MITHRAA M / POSITIONING DRAFT</span></div></section>
<section className="section shell"><div className="section-kicker"><span>05 / IDEAS & PERSPECTIVES</span><a href="/insights/">EXPLORE IDEAS <ArrowUpRight size={15}/></a></div><div className="heading-row"><h2 className="display section-title">THINKING<br/>OUT LOUD.</h2><p>Notes on the craft of storytelling, the work before the camera, and the business behind the screen.</p></div><EssayCards/></section>
</>}
