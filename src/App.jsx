import {lazy,Suspense,useEffect,useRef,useState} from 'react'
import {motion,AnimatePresence,useReducedMotion} from 'framer-motion'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'
import Lenis from 'lenis'
import E from './eventDetails'
import Tour from './Tour'
import SiteFooter from './SiteFooter'
import {ringBell,Voice,Petals} from './fx'
const Door3D=lazy(()=>import('./Door3D'))
gsap.registerPlugin(ScrollTrigger,useGSAP)
const A=n=>`assets/${n}.webp`, tba=v=>v||'To be announced'
const gl=!!document.createElement('canvas').getContext('webgl2')
const G=[['06_welcome_living_room','Living room'],['13_gallery_kitchen','Kitchen'],['15_gallery_dining','Dining'],['14_gallery_bedroom','Bedroom'],['16_gallery_balcony','Balcony'],['17_gallery_garden','Garden'],['01_hero_house_exterior','Exterior'],['05_mansion_architecture_detail','Carved pillars']]
const Img=({n,...p})=><img src={A(n)} loading="lazy" alt="" {...p}/>
const Btn=p=><motion.button className="btn" whileHover={{scale:1.04}} whileTap={{scale:.96}} {...p}/>

function Hero({run}){
  const still=useReducedMotion(),[open,set]=useState(false)
  useEffect(()=>set(false),[run])
  const go=()=>document.getElementById('welcome').scrollIntoView({behavior:'instant'})
  const done=()=>{go();setTimeout(()=>set(false),600)}
  return <header className="hero"><Img n="02_hero_entrance_approach" className="shot" loading="eager"/>
    {open?<div className="stage"><Suspense fallback={null}><Door3D open done={done}/></Suspense></div>:
    <div className="title"><h1>Royal Abode</h1><p>{E.family?`${E.family} invite you to our housewarming`:'You are invited to our housewarming'}</p><Btn onClick={()=>still||!gl?go():set(true)}>Enter our home</Btn></div>}
  </header>
}
function Details(){
  const [now,tick]=useState(Date.now()),[msg,say]=useState('')
  useEffect(()=>{const t=setInterval(()=>tick(Date.now()),1000);return()=>clearInterval(t)},[])
  const s=E.start?new Date(E.start):null,e=s&&new Date(E.end||+s+108e5),z=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,'')
  const left=s?Math.max(0,s-now)/1000:0
  const esc=v=>v.replace(/[\\,;]/g,'\\$&').replace(/\n/g,'\\n')
  const ics=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Royal Abode//EN','BEGIN:VEVENT',`UID:${z(s)}@royal-abode`,`DTSTAMP:${z(new Date())}`,`DTSTART:${z(s)}`,`DTEND:${z(e)}`,'SUMMARY:Housewarming Ceremony',`LOCATION:${esc(E.address)}`,'END:VEVENT','END:VCALENDAR'].join('\r\n')],{type:'text/calendar'}));a.download='housewarming.ics';a.click()}
  const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);say(m)}catch{say('Could not copy. Please copy it by hand.')}}
  const share=()=>navigator.share?navigator.share({title:'Our housewarming',url:location.href}).catch(()=>{}):copy(location.href,'Link copied')
  const maps=E.mapsUrl||(E.address&&'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(E.address))
  return <>
    <Img n="20_gold_ornament_asset" className="orn"/><h2>Housewarming Ceremony</h2>
    <p className="date">{s?s.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'Date to be announced'}</p>
    {s&&<p>{Math.floor(left/86400)} days, {Math.floor(left/3600)%24} hours, {Math.floor(left/60)%60} minutes, {Math.floor(left%60)} seconds to go</p>}
    <dl>{[['Hosts',E.family],['Pooja',E.poojaTime],['Celebration',E.celebrationTime],['Venue',E.address],['Contact',E.contact]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{tba(v)}</dd></div>)}</dl>
    {s&&<><Btn onClick={()=>window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Housewarming&dates=${z(s)}/${z(e)}&location=${encodeURIComponent(E.address)}`)}>Add to Google Calendar</Btn><Btn onClick={ics}>Download .ics</Btn></>}
    <Btn onClick={share}>Share invitation</Btn><p role="status">{msg}</p></>
}
export default function App(){
  const [run,setRun]=useState(0),[lit,light]=useState(false),[bell,ring]=useState(0),[load,setL]=useState(0),audio=useRef(),[on,setOn]=useState(false)
  useEffect(()=>{const l=['02_hero_entrance_approach','03_carved_double_doors','06_welcome_living_room'];let n=0
    l.forEach(f=>{const i=new Image();i.onload=i.onerror=()=>setL(++n/l.length*100);i.src=A(f)})},[])
  useEffect(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
    const l=new Lenis();l.on('scroll',ScrollTrigger.update);const f=t=>l.raf(t*1000);gsap.ticker.add(f)
    return()=>{gsap.ticker.remove(f);l.destroy()}},[])
  useEffect(()=>{const h=()=>{if(document.hidden){audio.current?.pause();setOn(false)}};document.addEventListener('visibilitychange',h);return()=>document.removeEventListener('visibilitychange',h)},[])
  if(load<100)return <div className="loader">✦<progress max="100" value={load}/>{Math.round(load)}%</div>
  return <><div className="progress"/>
    <nav>{['welcome','pooja','details','location'].map(x=><a key={x} href={'#'+x}>{x[0].toUpperCase()+x.slice(1)}</a>)}
      {E.music&&<button onClick={()=>{on?audio.current.pause():audio.current.play();setOn(!on)}}>{on?'Music off':'Music on'}</button>}</nav>
    {E.music&&<audio ref={audio} src={E.music} loop/>}
    <Petals burst={bell}/><Voice/>
    <Hero run={run}/>
    <Tour rooms={[
      ['06_welcome_living_room','welcome',<><h2>Every home tells a story.<br/>Today, we begin writing ours.</h2><p>With hearts full of happiness and gratitude, we invite you to celebrate the beginning of a beautiful new chapter in our lives.</p>
        <div className="frame"><Img n="08_family_frame_background"/>{E.familyPhoto?<img className="face" src={E.familyPhoto} alt="Our family"/>:null}</div><h2>{E.family||'Our family'}</h2></>],
      ['11_pooja_havan','pooja',<><h2>Griha Pravesh</h2><p>Tap the diya to light it.</p><button className={'diya'+(lit?' lit':'')} aria-label="Light the diya" onClick={()=>light(!lit)}><Img n="10_pooja_diya"/><i className="flame"/></button><p role="status">{lit?'May this home be filled with light, health and laughter.':''}</p><div className="row"><Img n="09_pooja_kalash" alt="Kalash"/><Img n="12_pooja_kolam" alt="Kolam"/></div></>],
      ['15_gallery_dining','details',<Details/>],
      ['13_gallery_kitchen','kitchen',<><h2>The kitchen</h2><p>Where the first pot of milk boils over, and every good morning begins.</p></>],
      ['14_gallery_bedroom','bedroom',<><h2>The bedroom</h2><p>A quiet corner for rest and soft morning light.</p></>],
      ['16_gallery_balcony','balcony',<><h2>The balcony</h2><p>For evening coffee and long conversations.</p></>],
      ['17_gallery_garden','location',<><h2>Find our home</h2><p>{tba(E.address)}</p>{(E.mapsUrl||E.address)&&<Btn onClick={()=>window.open(E.mapsUrl||'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(E.address))}>Get directions</Btn>}{E.address&&<Btn onClick={()=>navigator.clipboard?.writeText(E.address)}>Copy address</Btn>}</>],
      ['18_final_house_evening','thanks',<><h2>A New Home.<br/>A New Beginning.<br/>A Lifetime of Beautiful Memories.</h2><p>Your presence and blessings will make our celebration even more special.</p>
        <Btn onClick={()=>{ringBell();ring(bell+1)}}>🔔 Ring the bell</Btn>
        {bell>0&&<><p>With love and gratitude, welcome home.</p></>}
        <Btn onClick={()=>{scrollTo(0,0);setRun(run+1)}}>Replay experience</Btn></>]
    ]}/><SiteFooter/></>
    
}
