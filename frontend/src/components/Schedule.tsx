import { Canvas } from '@react-three/fiber'
import ThreeScene from './ThreeScene.tsx'
import '../styles/Schedule.css'

export default function Schedule(){

    return (
        <main>  
            <Canvas>
                <ThreeScene />
            </Canvas>
        </main>
    )
}