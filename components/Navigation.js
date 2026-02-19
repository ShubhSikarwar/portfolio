'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Navigation() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mixBlendMode: 'difference'
            }}
        >
            <Link href="/" style={{ color: 'white', fontWeight: 800, fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                AV.
            </Link>
            <div style={{ display: 'flex', gap: '2rem' }}>
                {['About', 'Experience', 'Projects', 'Contact'].map((item) => (
                    <Link key={item} href={`#${item.toLowerCase()}`} style={{ color: 'white', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {item}
                    </Link>
                ))}
            </div>
        </motion.nav>
    )
}
