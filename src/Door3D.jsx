import {Canvas,useFrame,useLoader,useThree} from '@react-three/fiber'
import {Suspense,useEffect,useMemo,useRef} from 'react'
import * as T from 'three'
import gsap from 'gsap'
const A=n=>`assets/${n}.webp`
function Petals(){
  const r=useRef(), o=useMemo(()=>new T.Object3D(),[]), n=innerWidth<700?30:80
  const p=useMemo(()=>Array.from({length:n},()=>[Math.random()*8-4,Math.random()*8,Math.random()*3,Math.random()*6]),[n])
  useFrame(({clock})=>{const t=clock.elapsedTime
    p.forEach(([x,y,z,s],i)=>{o.position.set(x+Math.sin(t+s)*.3,4-((y+t*.35)%8),z);o.rotation.set(t+s,s,t*.5);o.updateMatrix();r.current.setMatrixAt(i,o.matrix)})
    r.current.instanceMatrix.needsUpdate=true})
  return <instancedMesh ref={r} args={[null,null,n]}><circleGeometry args={[.045,6]}/><meshStandardMaterial color="#e8920c" side={2}/></instancedMesh>
}
function Scene({open,done}){
  const [door,room]=useLoader(T.TextureLoader,[A('03_carved_double_doors'),A('06_welcome_living_room')])
  const L=useRef(),R=useRef(),{camera,size}=useThree()
  const halves=useMemo(()=>[0,.5].map(x=>{const t=door.clone();t.colorSpace=T.SRGBColorSpace;t.repeat.set(.5,1);t.offset.x=x;t.needsUpdate=true;return t}),[door])
  room.colorSpace=T.SRGBColorSpace
  const far=Math.max(8,5.5/(.728*size.width/size.height))
  useEffect(()=>{if(!open)camera.position.set(0,0,far)},[far,open])
  useEffect(()=>{if(!open)return
    const tl=gsap.timeline({onComplete:done})
    tl.to([L.current.children[1].rotation,R.current.children[1].rotation],{z:.7,duration:.4,yoyo:true,repeat:1})
      .to(L.current.rotation,{y:1.75,duration:2.4,ease:'power2.inOut'})
      .to(R.current.rotation,{y:-1.75,duration:2.4,ease:'power2.inOut'},'<')
      .to(camera.position,{z:-.6,duration:2.6,ease:'power2.in'},'<.6')
    return()=>tl.kill()},[open])
  const Leaf=(s,map,ref)=><group ref={ref} position={[s*2,0,0]}>
    <mesh position={[-s,0,0]}><boxGeometry args={[2,5,.12]}/>{[0,1,2,3,4,5].map(i=>
      <meshStandardMaterial key={i} attach={`material-${i}`} map={i===4?map:null} color={i===4?'#fff':'#3b2012'} roughness={.6}/>)}</mesh>
    <mesh position={[-s*1.75,-.1,.14]}><torusGeometry args={[.13,.025,12,32]}/><meshStandardMaterial color="#d8ae55" metalness={.8} roughness={.3}/></mesh>
  </group>
  return <>
    <ambientLight intensity={1.6}/><directionalLight position={[3,4,5]} intensity={1.6} color="#ffdca0"/>
    <mesh position={[0,0,-3]}><planeGeometry args={[6,7.5]}/><meshBasicMaterial map={room}/></mesh>
    {Leaf(-1,halves[0],L)}{Leaf(1,halves[1],R)}
    {[[-2.15,0,.3,5.6],[2.15,0,.3,5.6],[0,2.65,4.6,.3]].map(([x,y,w,h],i)=><mesh key={i} position={[x,y,0]}><boxGeometry args={[w,h,.4]}/><meshStandardMaterial color="#d9c6a3"/></mesh>)}
    <Petals/>
  </>
}
export default p=><Canvas camera={{fov:40}} dpr={[1,1.5]}><Suspense fallback={null}><Scene {...p}/></Suspense></Canvas>
