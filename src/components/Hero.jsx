
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import DHILogo from './DHILogo';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-eyebrow">
          INVESTING IN BHUTAN'S FUTURE
        </span>

        <h1>
          Creating Value.
          <br />
          <span>Building Bhutan.</span>
        </h1>

        <p className="hero-description">
          A commitment to sustainable growth, responsible investment
          and creating lasting value for the people of Bhutan.
        </p>

        <div className="hero-actions">
          <a href="#about" className="primary-button">
            Discover DHI <ArrowRight size={18} />
          </a>

          <a href="#businesses" className="secondary-button">
            Explore Our Businesses
          </a>
        </div>

        <div className="hero-note">
          <span className="hero-note-line"></span>
          <span>Driving sustainable national prosperity</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>

        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={1.5} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={2}
          />
          <directionalLight
            position={[-5, -3, 2]}
            intensity={1}
          />

          <Suspense fallback={null}>
            <DHILogo />
          </Suspense>

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={true}
            autoRotate
            autoRotateSpeed={0.7}
          />
        </Canvas>

        <span className="visual-caption">
          DRUK HOLDING AND INVESTMENTS
        </span>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ChevronDown size={18} />
      </a>
    </section>
  );
}
