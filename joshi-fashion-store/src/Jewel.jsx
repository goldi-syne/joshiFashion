import {useRef} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
const gold=<meshStandardMaterial color="#C5A46D" metalness={.8} roughness={.25}/>;
function Ring(){const g=useRef();const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 useFrame((s,d)=>{if(!still)g.current.rotation.y+=d*.4;g.current.rotation.x=s.pointer.y*.3});
 return <group ref={g}><mesh><torusGeometry args={[1.5,.14,24,90]}/>{gold}</mesh>
 {Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2;return <mesh key={i} position={[Math.cos(a)*1.5,Math.sin(a)*1.5,.18]}><octahedronGeometry args={[.13]}/><meshStandardMaterial color={i%2?'#FAF8F3':'#a33a5a'} metalness={.6} roughness={.1} flatShading/></mesh>})}</group>}
export default function Jewel(){return <Canvas camera={{position:[0,0,5]}} dpr={[1,1.5]} aria-label="Decorative 3D jewelled ring"><ambientLight intensity={1}/><directionalLight position={[3,4,5]} intensity={3}/><pointLight position={[-3,-2,2]} intensity={20}/><Ring/></Canvas>}
