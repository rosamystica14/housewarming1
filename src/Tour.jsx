import {useEffect,useRef} from 'react'
const c=v=>Math.min(1,Math.max(0,v))
export default function Tour({rooms}){
  const ref=useRef()
  useEffect(()=>{
    const bg=[...ref.current.querySelectorAll('.room')],panels=[...ref.current.querySelectorAll('.panel')]
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches
    let id=0
    const draw=()=>{id=0
      const h=innerHeight,r=panels.map(p=>p.getBoundingClientRect())
      const enter=r.map((b,i)=>i?c((h-b.top)/h):1)
      bg.forEach((el,i)=>{
        const a=enter[i],n=enter[i+1]||0,t=c((h-r[i].top)/(r[i].height+h))
        el.style.visibility=a>0&&n<1?'visible':'hidden'
        const img=el.firstChild
        if(still){el.style.opacity=a;return}
        // turn like the walls of a room: old wall swings left, next swings in from the right
        el.style.transformOrigin=n>0?'right center':'left center'
        el.style.transform=`translateX(${(1-a-n)*100}%) rotateY(${(n-(1-a))*-75}deg)`
        el.style.filter=`brightness(${1-.5*Math.max(n,1-a)})`
        // look around and step forward within the room
        img.style.transform=`scale(${1.12+t*.22}) rotateY(${(t-.5)*-12}deg)`
        img.style.objectPosition=`50% ${30+t*40}%`
        const card=panels[i].firstChild,off=Math.max(-1,Math.min(1,(r[i].top+r[i].height/2-h/2)/h))
        card.style.transform=`perspective(1000px) rotateX(${off*14}deg) translateY(${off*60}px)`
      })}
    const on=()=>{id||=requestAnimationFrame(draw)}
    addEventListener('scroll',on,{passive:true});addEventListener('resize',on);draw()
    return()=>{removeEventListener('scroll',on);removeEventListener('resize',on);cancelAnimationFrame(id)}
  },[])
  return <main ref={ref} className="tour">
    <div className="rooms" aria-hidden="true">{rooms.map(([img],i)=><div className="room" key={i}><img src={`assets/${img}.webp`} alt=""/></div>)}</div>
    <div className="panels">{rooms.map(([,id,content],i)=><section className={'panel '+(i%2?'right':'left')} id={id} key={id}><div className="card">{content}</div></section>)}</div>
  </main>
}
