'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, MeshDistortMaterial, Sphere } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useScroll, useTransform } from 'framer-motion'

function FloatingPoints() {
    const ref = useRef()
    const { scrollYProgress } = useScroll()

    const points = useMemo(() => {
        const p = new Float32Array(1500 * 3)
        for (let i = 0; i < 1500; i++) {
            p[i * 3] = (Math.random() - 0.5) * 15
            p[i * 3 + 1] = (Math.random() - 0.5) * 15
            p[i * 3 + 2] = (Math.random() - 0.5) * 15
        }
        return p
    }, [])

    useFrame((state, delta) => {
        const scroll = scrollYProgress.get()
        ref.current.rotation.x += delta * 0.05
        ref.current.rotation.y += delta * 0.07
        ref.current.position.y = -scroll * 2
    })

    return (
        <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#444"
                size={0.015}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </Points>
    )
}

function MorphingShape() {
    const mesh = useRef()
    const { scrollYProgress } = useScroll()

    // Scale and position based on scroll
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.5])
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.2])

    useFrame((state) => {
        const time = state.clock.getElapsedTime()
        mesh.current.rotation.x = Math.cos(time / 4) / 2
        mesh.current.rotation.y = Math.sin(time / 4) / 2
        mesh.current.rotation.z += 0.002

        // Sync with motion values (optional, or just use useFrame for everything)
        // For simplicity, we can just use scrollYProgress.get() here
        const s = scrollYProgress.get()
        mesh.current.position.x = Math.sin(time / 2) * 0.5 + (s * 2)
        mesh.current.position.y = Math.cos(time / 2) * 0.2 - (s * 5)
    })

    return (
        <Sphere args={[1, 100, 100]} ref={mesh} position={[2, 0, -2]}>
            <MeshDistortMaterial
                color="#222"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0}
                metalness={1}
            />
        </Sphere>
    )
}

export default function Background3D() {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            pointerEvents: 'none'
        }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <FloatingPoints />
                <MorphingShape />
            </Canvas>
        </div>
    )
}
