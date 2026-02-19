'use client'

import { motion } from 'framer-motion'

export default function Hero() {
    const line1 = "Architecting".split("")
    const line2 = "Digital Resilience".split("")

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
        }),
    }

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 100,
        },
    }

    return (
        <section className="section container" id="hero">
            <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
                className="hero-title"
            >
                <div style={{ overflow: 'hidden', display: 'flex', flexWrap: 'wrap' }}>
                    {line1.map((char, index) => (
                        <motion.span variants={child} key={index}>
                            {char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                </div>
                <div style={{ overflow: 'hidden', display: 'flex', flexWrap: 'wrap', color: 'var(--secondary)' }}>
                    {line2.map((char, index) => (
                        <motion.span variants={child} key={index}>
                            {char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                </div>
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="title-secondary"
            >
                Senior Principal Architect with 11+ years of expertise in JVM internals, distributed systems, and cloud-native infrastructure.
            </motion.p>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                style={{ marginTop: '4rem' }}
            >
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.5 }}>
                    Scroll to explore
                </span>
            </motion.div>
        </section>
    )
}
