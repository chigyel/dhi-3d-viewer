
import { useGLTF } from '@react-three/drei';

export default function DHILogo() {

  const { scene } = useGLTF('/models/DHI_Logo.glb');

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 0, 0]}
    />
  );
}

useGLTF.preload('/models/DHI_Logo.glb');
