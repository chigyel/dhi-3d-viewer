
import { Suspense } from 'react';

import { Canvas } from '@react-three/fiber';

import {
  OrbitControls
} from '@react-three/drei';

import DHILogo from './components/DHILogo';

import './App.css';

function App() {

  return (

    <div className="app">

      <header className="header">
        <h1>DHI 3D EXPERIENCE</h1>
        <p>Interactive 3D Logo Showcase</p>
      </header>

      <main className="viewer">

        <Canvas
          camera={{
            position: [0, 0, 8],
            fov: 45
          }}
          dpr={[1, 2]}
        >

          {/* Scene background */}
          <color
            attach="background"
            args={['#101827']}
          />

          {/* Lighting */}
          <ambientLight intensity={1.5} />

          <directionalLight
            position={[5, 5, 5]}
            intensity={2}
          />

          <directionalLight
            position={[-5, -3, 2]}
            intensity={1}
          />

          {/* Load the logo */}
          <Suspense fallback={null}>
            <DHILogo />
          </Suspense>

          {/* Mouse controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={15}
          />

        </Canvas>

      </main>

      <footer className="footer">
        <p>
          Drag to rotate | Scroll to zoom
        </p>
      </footer>

    </div>

  );
}

export default App;
