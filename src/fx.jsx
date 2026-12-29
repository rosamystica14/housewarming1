import {useEffect,useRef,useState} from 'react'
import E from './eventDetails'
export function ringBell(){
  const a=new (window.AudioContext||window.webkitAudioContext)();a.resume()
  ;[0,.6,1.2].forEach(d=>[[660,.5],[1320,.25],[1782,.15],[2745,.08]].forEach(([f,v])=>{
    const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+d
    o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+2)
    o.connect(g).connect(a.destination);o.start(t);o.stop(t+2)}))
  setTimeout(()=>a.close(),4000)
}
export function Voice(){
  const [on,set]=useState(false),s=window.speechSynthesis
  useEffect(()=>()=>s?.cancel(),[])
  if(!s)return null
  const play=()=>{if(on){s.cancel();return set(false)}
    s.cancel();const u=new SpeechSynthesisUtterance(E.voice),v=s.getVoices()
    u.voice=v.find(x=>x.lang==='en-IN')||v.find(x=>x.lang.startsWith('en'))||null;u.rate=.92
    u.onend=u.onerror=()=>set(false);s.speak(u);set(true)}
  return <button className="voice" aria-label="Play or stop the voice invitation" onClick={play}>{on?'■':<>▶<span> Hear our invitation</span></>}</button>
}
export function Petals({burst}){
  const ref=useRef(),list=useRef([])
  const make=top=>({x:Math.random()*innerWidth,y:top?-20-Math.random()*innerHeight*.6:Math.random()*innerHeight,s:5+Math.random()*7,v:.5+Math.random(),a:Math.random()*6,h:22+Math.random()*24})
  useEffect(()=>{if(burst)for(let i=0;i<90;i++)list.current.push({...make(true),once:true,v:2+Math.random()*2})},[burst])
  useEffect(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
    const cv=ref.current,x=cv.getContext('2d');let id
    const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size)
    for(let i=0,n=innerWidth<700?18:40;i<n;i++)list.current.push(make())
    const draw=()=>{x.clearRect(0,0,cv.width,cv.height)
      list.current=list.current.filter(p=>!(p.once&&p.y>cv.height+20))
      for(const p of list.current){p.y+=p.v;p.a+=.02;p.x+=Math.sin(p.a)*.8
        if(!p.once&&p.y>cv.height+20){p.y=-20;p.x=Math.random()*cv.width}
        x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,.35+Math.abs(Math.cos(p.a*1.7))*.65)
        x.fillStyle=`hsl(${p.h} 92% 52%)`;x.beginPath();x.moveTo(0,-p.s)
        x.bezierCurveTo(p.s,-p.s*.6,p.s*.7,p.s*.8,0,p.s);x.bezierCurveTo(-p.s*.7,p.s*.8,-p.s,-p.s*.6,0,-p.s);x.fill();x.restore()}
      id=requestAnimationFrame(draw)}
    draw();return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);list.current=[]}
  },[])
  return <canvas ref={ref} className="petals" aria-hidden="true"/>
}
