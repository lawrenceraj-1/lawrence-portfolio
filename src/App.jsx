import {useState,useEffect} from 'react'
import {motion} from 'framer-motion'
import {Menu,X,ArrowUp,Github,Linkedin,Mail,Download} from 'lucide-react'
import * as D from './data'
const NAV=['Home','About','Skills','Projects','Services','Contact']
const Section=({id,title,children})=>(
 <motion.section id={id} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} className="max-w-6xl mx-auto px-5 py-20">
  <h2 className="text-3xl mb-8">{title}</h2>{children}</motion.section>)
const Link=({href,children,cls=''})=>href
 ?<a className={'btn '+cls} href={href} target={href[0]==='#'?undefined:'_blank'} rel="noreferrer">{children}</a>
 :<span className="btn" aria-disabled="true" title="Not available yet">{children} (soon)</span>
const Bars=({tall})=>(<div aria-hidden="true" className={'flex items-end gap-2 '+(tall||'h-32')}>
 {[35,55,42,70,60,85,72,95].map((h,i)=><motion.span key={i} className="flex-1 bg-gradient-to-t from-[#8B5CF6]/10 to-[#A78BFA]/70" initial={{height:0}} whileInView={{height:h+'%'}} viewport={{once:true}} transition={{delay:i*.07}}/>)}</div>)
export default function App(){
 const [open,setOpen]=useState(false),[top,setTop]=useState(false),[note,setNote]=useState('')
 useEffect(()=>{
  const s=()=>setTop(scrollY>600), m=e=>{document.body.style.backgroundImage=`radial-gradient(500px at ${e.clientX}px ${e.clientY}px,#8b5cf618,transparent)`;document.body.style.backgroundAttachment='fixed'}
  addEventListener('scroll',s);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('pointermove',m)
  return ()=>{removeEventListener('scroll',s);removeEventListener('pointermove',m)}},[])
 const links=NAV.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)} className="py-2 hover:text-[#C4B5FD]">{n}</a>)
 return (<>
 <header className="sticky top-0 z-20 bg-[#0B0714]/90 backdrop-blur border-b border-[#a78bfa26]">
  <nav className="max-w-6xl mx-auto px-5 py-3 flex justify-between items-center">
   <a href="#home" className="font-bold">Lawrence Raj</a>
   <div className="hidden md:flex gap-6">{links}</div>
   <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </nav>{open&&<div className="md:hidden flex flex-col px-5 pb-3">{links}</div>}
 </header>
 <main>
  <section id="home" className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-[3fr_2fr] gap-12 items-center">
   <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
    <p className="text-[#C4B5FD]">Lawrence Raj, Data Analyst, Python Developer and Business Intelligence Enthusiast</p>
    <h1 className="text-4xl md:text-6xl my-5">Turning Raw Data Into Meaningful Business Decisions.</h1>
    <p className="text-[#A1A1AA] max-w-xl mb-8">I build data-driven solutions, interactive dashboards, and intelligent automation tools that help businesses make better decisions.</p>
    <div className="flex flex-wrap gap-3"><Link href="#projects" cls="primary">Explore My Projects</Link><Link href="#contact">Let's Work Together</Link><Link href={D.RESUME_URL}><Download size={16}/>Download Resume</Link></div>
   </motion.div><Bars tall="h-48 md:h-80"/>
  </section>
  <Section id="about" title="About me"><p className="text-[#A1A1AA] max-w-2xl leading-8">I am an aspiring Data Analyst in AI and Data Science at Jeppiaar Institute of Technology. I work on practical solutions using Python, SQL, Excel and Power BI, covering data analytics, visualization, business intelligence and AI-powered applications.</p></Section>
  <Section id="skills" title="Skills">{[['Currently proficient',D.PROFICIENT],['Learning and building with',D.LEARNING]].filter(g=>g[1].length).map(([t,list])=><div key={t} className="mb-6"><h3 className="mb-3 text-[#C4B5FD]">{t}</h3><ul className="flex flex-wrap gap-3">{list.map(s=><motion.li whileHover={{y:-3}} key={s} className="glass px-4 py-3">{s}</motion.li>)}</ul></div>)}</Section>
  <Section id="projects" title="Featured projects"><div className="space-y-6">{D.PROJECTS.map(p=>(
   <article key={p.title} className="glass p-5 grid md:grid-cols-[2fr_3fr] gap-6 hover:border-[#8B5CF6]">
    {p.image?<img src={p.image} alt={p.title+' screenshot'} loading="lazy"/>:<div><Bars/><p className="text-xs text-[#A1A1AA] mt-2">Illustration. Screenshot coming soon.</p></div>}
    <div><h3 className="text-xl">{p.title}</h3>{p.dev&&<p className="text-amber-300 text-sm">In development</p>}
     <p className="text-[#A1A1AA] my-3">{p.text}</p><p className="text-sm text-[#C4B5FD]">{p.stack}</p>
     {p.metrics&&<dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">{p.metrics.map(([k,v])=><div key={k}><dt className="text-xs text-[#A1A1AA]">{k}</dt><dd className="text-xl font-bold">{v}</dd></div>)}</dl>}
     <div className="flex flex-wrap gap-2 mt-4"><Link href={p.page}>View Project</Link><Link href={p.repo}><Github size={16}/>GitHub</Link>{p.demo&&<Link href={p.demo}>Live Demo</Link>}</div>
    </div></article>))}</div></Section>
  <Section id="services" title="Services"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">{D.SERVICES.map(([t,d])=><div key={t} className="glass p-5"><h3 className="mb-2">{t}</h3><p className="text-[#A1A1AA]">{d}</p></div>)}</div><Link href="#contact" cls="primary">Request a Project</Link></Section>
  <Section id="process" title="How I work"><ol className="grid md:grid-cols-6 gap-5">{D.STEPS.map((s,i)=><li key={s} className="border-l-2 md:border-l-0 md:border-t-2 border-[#8B5CF6] pl-4 md:pl-0 md:pt-4"><b className="text-[#A78BFA]">{i+1}</b><p>{s}</p></li>)}</ol></Section>
  <Section id="contact" title="Contact"><div className="grid md:grid-cols-2 gap-8">
   <div className="flex flex-col items-start gap-3"><Link href={D.EMAIL&&'mailto:'+D.EMAIL}><Mail size={16}/>Email</Link><Link href={D.LINKEDIN}><Linkedin size={16}/>LinkedIn</Link><Link href={D.GITHUB}><Github size={16}/>GitHub</Link></div>
   <form className="glass p-5 space-y-3" onSubmit={async e=>{
  e.preventDefault()
  const form=e.currentTarget
  const data=new FormData(form)
  data.append('access_key',D.WEB3FORMS_KEY)
  setNote('Sending...')
  try{
    const res=await fetch('https://api.web3forms.com/submit',{method:'POST',body:data})
    const out=await res.json()
    if(out.success){setNote('Message sent. Thank you!');form.reset()}
    else setNote('Message not sent. Please contact me on LinkedIn.')
  }catch{setNote('Network error. Please try again.')}
}}>
  <input required name="name" aria-label="Name" placeholder="Name"/>
  <input required name="email" type="email" aria-label="Email" placeholder="Email"/>
  <select name="project_type" aria-label="Project type">{D.SERVICES.map(([t])=><option key={t}>{t}</option>)}</select>
  <textarea required name="message" rows="4" aria-label="Message" placeholder="Message"/>
  <button className="btn primary">Submit</button>
  <p role="status">{note}</p>
</form></div></Section>
 </main>
 <footer className="border-t border-[#a78bfa26] p-6 text-center text-[#A1A1AA]">© {new Date().getFullYear()} Lawrence Raj</footer>
 {top&&<a href="#home" aria-label="Back to top" className="btn primary fixed bottom-5 right-5"><ArrowUp size={18}/></a>}
 </>)}
