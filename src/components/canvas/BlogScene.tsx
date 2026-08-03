"use client";

import React, { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
// @ts-ignore
import { Stars, Float } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

// DNA Double-Helix
function DnaHelix() {
    const groupRef = useRef<THREE.Group>(null);
    const strand1Ref = useRef<THREE.InstancedMesh>(null);
    const strand2Ref = useRef<THREE.InstancedMesh>(null);
    const connectorRef = useRef<THREE.InstancedMesh>(null);

    const count = 40;

    const dummy = useMemo(() => new THREE.Object3D(), []);

    useFrame(({ clock }) => {
        if (!strand1Ref.current || !strand2Ref.current || !connectorRef.current) return;
        const t = clock.getElapsedTime() * 0.4;

        for (let i = 0; i < count; i++) {
            const progress = (i / count) * Math.PI * 4;
            const y = (i / count) * 7 - 3.5;

            // Strand 1
            dummy.position.set(Math.cos(progress + t) * 1.2, y, Math.sin(progress + t) * 1.2);
            dummy.scale.setScalar(0.1);
            dummy.updateMatrix();
            strand1Ref.current.setMatrixAt(i, dummy.matrix);

            // Strand 2 (offset by π)
            dummy.position.set(Math.cos(progress + t + Math.PI) * 1.2, y, Math.sin(progress + t + Math.PI) * 1.2);
            dummy.scale.setScalar(0.1);
            dummy.updateMatrix();
            strand2Ref.current.setMatrixAt(i, dummy.matrix);

            // Connectors (every 4)
            if (i % 4 === 0) {
                const ci = i / 4;
                const p1 = new THREE.Vector3(Math.cos(progress + t) * 1.2, y, Math.sin(progress + t) * 1.2);
                const p2 = new THREE.Vector3(Math.cos(progress + t + Math.PI) * 1.2, y, Math.sin(progress + t + Math.PI) * 1.2);
                const mid = p1.clone().add(p2).multiplyScalar(0.5);
                dummy.position.copy(mid);
                dummy.lookAt(p2);
                dummy.scale.set(0.03, 0.03, p1.distanceTo(p2));
                dummy.updateMatrix();
                connectorRef.current.setMatrixAt(ci, dummy.matrix);
            }
        }
        strand1Ref.current.instanceMatrix.needsUpdate = true;
        strand2Ref.current.instanceMatrix.needsUpdate = true;
        connectorRef.current.instanceMatrix.needsUpdate = true;

        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.1;
        }
    });

    return (
        <group ref={groupRef} position={[3, 0, -4]}>
            <instancedMesh ref={strand1Ref} args={[undefined, undefined, count]}>
                <sphereGeometry args={[1, 12, 12]} />
                <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
            </instancedMesh>
            <instancedMesh ref={strand2Ref} args={[undefined, undefined, count]}>
                <sphereGeometry args={[1, 12, 12]} />
                <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={0.8} />
            </instancedMesh>
            <instancedMesh ref={connectorRef} args={[undefined, undefined, count / 4]}>
                <cylinderGeometry args={[1, 1, 1, 6]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} transparent opacity={0.4} />
            </instancedMesh>
        </group>
    );
}

// Floating geometric accent meshes
function FloatingAccents() {
    const meshes = useMemo(() => Array.from({ length: 6 }, (_, i) => ({
        position: [
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 6,
            -6 + Math.random() * -4,
        ] as [number, number, number],
        color: i % 2 === 0 ? "#00f0ff" : "#ff00ff",
        scale: 0.15 + Math.random() * 0.25,
    })), []);

    return (
        <>
            {meshes.map((m, i) => (
                <Float key={i} speed={1 + i * 0.3} rotationIntensity={0.5} floatIntensity={0.8}>
                    <mesh position={m.position} scale={m.scale}>
                        <octahedronGeometry args={[1, 0]} />
                        <meshStandardMaterial
                            color={m.color}
                            emissive={m.color}
                            emissiveIntensity={0.6}
                            wireframe
                        />
                    </mesh>
                </Float>
            ))}
        </>
    );
}

export const BlogScene: React.FC = () => {
    return (
        <Canvas
            camera={{ position: [0, 0, 8], fov: 60 }}
            gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
            dpr={[1, 1.5]}
            frameloop="always"
            style={{ background: "transparent" }}
        >
            <ambientLight intensity={0.3} />
            <pointLight position={[5, 5, 5]} intensity={2} color="#00f0ff" />
            <pointLight position={[-5, -5, 5]} intensity={1.5} color="#ff00ff" />

            <Suspense fallback={null}>
                <DnaHelix />
                <FloatingAccents />
                <Stars radius={80} depth={30} count={2000} factor={4} saturation={1} fade speed={0.3} />
            </Suspense>

            <EffectComposer>
                <Bloom intensity={2} luminanceThreshold={0.1} luminanceSmoothing={0.9} radius={0.5} />
            </EffectComposer>
        </Canvas>
    );
};
