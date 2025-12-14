import { Box,Gltf, OrbitControls,PerspectiveCamera,Environment } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Avatar } from "../../public/models/Emilian-avatar";


export default function EnvironmentComp(){
    return (
        <Canvas>
            <OrbitControls/>
            <Environment preset="city" color={"white"}/>
            <ambientLight intensity={0.8} color={"pink"}/>
            
            {/* <directionalLight position={[0, 5, 0]} intensity={1} castShadow/>
            <pointLight position={[0, 2, 0]} intensity={1}castShadow/> */}

            <Gltf src="/models/classroom.glb"
            position={[0, -8, 0]}
            rotation={[0, Math.PI, 0]}
            />
            <Avatar
            scale={[10.5,10.7,10.5]}
            position={[20, -9.95, 32]}
            rotation={[0, 4.5, 0]}         
            />
        </Canvas>
    );
}