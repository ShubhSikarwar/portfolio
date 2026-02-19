'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function Cursor() {
    const [isMobile, setIsMobile] = useState(false)
    const cursorX = useSpring(0, { damping: 20, stiffness: 100 })
    const cursorY = useSpring(0, { damping: 20, stiffness: 100 })

    useEffect(() => {
        setIsMobile(window.innerWidth < 768)

        const moveCursor = (e) => {
            cursorX.set(e.clientX - 10)
            cursorY.set(e.clientY - 10)
        }

        if (!isMobile) {
            window.addEventListener('mousemove', moveCursor)
        }

        return () => {
            window.removeEventListener('mousemove', moveCursor)
        }
    }, [cursorX, cursorY, isMobile])

    if (isMobile) return null

    return (
        <motion.div
            style={{
                position: 'fixed',
                left: 0,
                top: 0,
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: 'white',
                mixBlendMode: 'difference',
                pointerEvents: 'none',
                zIndex: 9999,
                x: cursorX,
                y: cursorY,
            }}
        />
    )
}
