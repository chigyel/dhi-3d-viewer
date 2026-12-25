
import { useGLTF } from '@react-three/drei';

export default function DHILogo() {

  // Load the 3D model
  const { scene } = useGLTF('/models/DHI_Logo.glb');

  // Display the loaded model
  return (
    <primitive
      object={scene}
      scale={0.01}
      position={[0, 0, 0]}
    />
  );
}

// Preload the model
useGLTF.preload('/models/DHI_Logo.glb');
