"use client";

import React, { useRef, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
// @ts-ignore
import { Icosahedron, Edges } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const WireframeGlobe = () => {
    const groupRef = useRef<THREE.Group>(null);
    const innerRef = useRef<THREE.Mesh>(null);
    const outerRef = useRef<THREE.Mesh>(null);

    useLayoutEffect(() => {
        if (!groupRef.current) return;

        // Scroll-driven rotation and scale
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1,
            }
        });

        tl.to(groupRef.current.rotation, {
            y: Math.PI * 4,
            x: Math.PI * 0.5,
            ease: "none"
        });

        tl.to(groupRef.current.scale, {
            x: 0.8,
            y: 0.8,
            z: 0.8,
            ease: "power1.inOut"
        }, 0);

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    useFrame((state) => {
        const time = state.clock.elapsedTime;

        if (innerRef.current) {
            // Constant subtle spin
            innerRef.current.rotation.y += 0.002;
            // Float effect
            innerRef.current.position.y = Math.sin(time * 0.5) * 0.1;
        }

        if (outerRef.current) {
            outerRef.current.rotation.y -= 0.001;
            outerRef.current.rotation.z += 0.001;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Inner glowing core */}
            <Icosahedron args={[1.8, 2]} ref={innerRef}>
                <meshBasicMaterial color="#00f0ff" wireframe opacity={0.15} transparent />
                <Edges
                    linewidth={2}
                    threshold={15}
                    color="#00f0ff"
                />
            </Icosahedron>

            {/* Outer subtle cage */}
            <Icosahedron args={[2.8, 1]} ref={outerRef}>
                <meshBasicMaterial color="#ff00ff" wireframe opacity={0.08} transparent />
                <Edges
                    linewidth={1}
                    threshold={15}
                    color="#ff00ff"
                />
            </Icosahedron>
        </group>
    );
};

