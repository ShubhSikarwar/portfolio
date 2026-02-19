'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'

const projects = [
    {
        title: "LedgerStream",
        category: "Distributed Systems",
        desc: "A high-throughput distributed ledger implemented in Java/Kafka, handling 50k transactions per second with sub-millisecond persistence.",
        tags: ["Java", "Kafka", "Cassandra", "gRPC"]
    },
    {
        title: "NeoCloud",
        category: "Infrastructure",
        desc: "Self-healing Kubernetes operator for multi-cloud JVM deployments. Reduced resource overhead by 25% through dynamic heap scaling.",
        tags: ["Go", "Kubernetes", "AWS", "Prometheus"]
    },
    {
        title: "Vortex Analytics",
        category: "Real-time Data",
        desc: "Reactive stream processing engine for financial market data. Leverages Project Loom (Virtual Threads) for massive concurrency.",
        tags: ["Java 21", "Project Loom", "Redis", "Grafana"]
    }
]

function ProjectCard({ proj, index }) {
    const container = useRef(null)
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], [-50, 50])
    const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2])

    return (
        <motion.div
            ref={container}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="project-card"
        >
            <div style={{
                height: '400px',
                background: '#0a0a0a',
                borderRadius: '1.5rem',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <motion.div
                    style={{ y, rotate, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <div className="overlay" />
                    <span style={{
                        fontSize: '3rem',
                        fontWeight: 800,
                        opacity: 0.1,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase'
                    }}>
                        {proj.title}
                    </span>
                </motion.div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--secondary)' }}>{proj.category}</span>
                <motion.div whileHover={{ scale: 1.2, rotate: 45 }}>
                    <ExternalLink size={20} style={{ opacity: 0.5 }} />
                </motion.div>
            </div>

            <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>{proj.title}</h3>
            <p style={{ color: 'var(--secondary)', marginBottom: '2rem', lineHeight: 1.7, fontSize: '1.1rem', maxWidth: '90%' }}>{proj.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {proj.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                ))}
            </div>

            <style jsx>{`
        .project-card:hover .overlay {
          opacity: 1;
        }
        .overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.5s ease;
        }
      `}</style>
        </motion.div>
    )
}

export default function Projects() {
    return (
        <section className="section container" id="projects">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                <span style={{ color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '0.8rem' }}>Recent Work</span>
                <h2 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '6rem', textTransform: 'uppercase', letterSpacing: '-0.04em', lineHeight: 1 }}>
                    Building Scalable <br /> Architectures
                </h2>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15rem' }}>
                {projects.map((proj, index) => (
                    <ProjectCard key={index} proj={proj} index={index} />
                ))}
            </div>
        </section>
    )
}
