import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './components/Scene';
import Overlay from './components/Overlay';

const Loader: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-arix-black text-arix-gold font-serif">
    <div className="animate-pulse tracking-widest text-xl">LOADING LUXURY...</div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-arix-black overflow-hidden">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Canvas
          shadows
          dpr={[1, 2]} // Quality scaling for retina
          gl={{ 
            antialias: false, // ToneMapping handles AA better usually combined with postprocessing
            powerPreference: "high-performance",
            alpha: false 
          }}
        >
          {/* Background Color via R3F Color attach */}
          <color attach="background" args={['#020403']} />
          
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* UI Layer */}
      <Overlay />
      
      {/* Initial Loader (Native DOM) */}
      <Suspense fallback={<Loader />}>
         {/* Scene content already suspends, but this handles top level lazy loads if any */}
      </Suspense>
    </div>
  );
};

export default App;