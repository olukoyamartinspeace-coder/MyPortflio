"use client";

import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
// @ts-ignore
import { Environment, Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { WireframeGlobe } from './WireframeGlobe';
import { useInView } from "framer-motion";

export const HeroScene = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { margin: "200px" });

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full">
            <Canvas
                camera={{ position: [0, 0, 8], fov: 45 }}
                gl={{
                    alpha: true,
                    antialias: false,
                    powerPreference: "high-performance"
                }}
                dpr={[1, 2]}
                frameloop={isInView ? "always" : "never"}
            >
                <ambientLight intensity={0.8} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00ff" />

                <Suspense fallback={null}>
                    <WireframeGlobe />
                    <Environment preset="night" />
                </Suspense>

                {/* Dense, cinematic floating particles */}
                <Stars radius={100} depth={50} count={3000} factor={6} saturation={1} fade speed={0.5} />

                {/* Post-processing for high-end neon glow */}
                <EffectComposer>
                    <Bloom
                        intensity={2.5}
                        luminanceThreshold={0.1}
                        luminanceSmoothing={0.9}
                        radius={0.6}
                    />
                </EffectComposer>
            </Canvas>
        </div>
    );
};
