import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls, useGLTF } from "@react-three/drei";
function Cat() {
  const { scene } = useGLTF("./cat.glb");
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}
export default function PortfolioScene() {
  return (
    <div style={{ height: 380 }}>
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 3.4], fov: 38 }}
        fallback={<a href="./cat.glb">Download cat model</a>}
      >
        <hemisphereLight intensity={1.6} groundColor="#e0b4cb" />
        <directionalLight position={[3, 5, 4]} intensity={2} />
        <directionalLight position={[-3, 2, -3]} intensity={3} />
        <Cat />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
