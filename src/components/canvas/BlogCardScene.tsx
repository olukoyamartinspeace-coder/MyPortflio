"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
// @ts-ignore
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface Props {
    primaryHex: string;
    secondaryHex: string;
}

function hexToThreeColor(hex: string) {
    return new THREE.Color(hex);
}

function ShimmerPlane({ primary, secondary }: { primary: string; secondary: string }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const matRef = useRef<any>(null);

    useFrame(({ clock }) => {
        if (meshRef.current) {
            meshRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.3) * 0.04;
        }
        if (matRef.current) {
            matRef.current.distort = 0.25 + Math.sin(clock.getElapsedTime() * 0.7) * 0.1;
        }
    });

    return (
        <mesh ref={meshRef} scale={[3.2, 2.1, 1]}>
            <planeGeometry args={[1, 1, 32, 32]} />
            <MeshDistortMaterial
                ref={matRef}
                color={hexToThreeColor(primary)}
                emissive={hexToThreeColor(secondary)}
                emissiveIntensity={0.4}
                distort={0.25}
                speed={1.5}
                transparent
                opacity={0.22}
                wireframe={false}
            />
        </mesh>
    );
}

function WireGrid({ primary }: { primary: string }) {
    const ref = useRef<THREE.Mesh>(null);
    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.x = clock.getElapsedTime() * 0.08;
            ref.current.rotation.y = clock.getElapsedTime() * 0.06;
        }
    });
    return (
        <mesh ref={ref} scale={[2.8, 2.8, 2.8]}>
            <torusGeometry args={[0.7, 0.02, 8, 48]} />
            <meshBasicMaterial color={hexToThreeColor(primary)} transparent opacity={0.15} wireframe />
        </mesh>
    );
}

export const BlogCardScene: React.FC<Props> = ({ primaryHex, secondaryHex }) => {
    return (
        <Canvas
            camera={{ position: [0, 0, 3], fov: 50 }}
            gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
            dpr={[1, 1.5]}
            frameloop="always"
            style={{ background: "transparent" }}
        >
            <ambientLight intensity={0.5} />
            <pointLight position={[3, 3, 3]} intensity={1.2} color={primaryHex} />
            <pointLight position={[-3, -3, 3]} intensity={0.8} color={secondaryHex} />
            <Suspense fallback={null}>
                <ShimmerPlane primary={primaryHex} secondary={secondaryHex} />
                <WireGrid primary={primaryHex} />
            </Suspense>
        </Canvas>
    );
};
