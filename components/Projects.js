'use client'

import { motion } from 'framer-motion'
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

export default function Projects() {
    return (
        <section className="section container" id="projects">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                style={{ fontSize: '3rem', marginBottom: '4rem', textTransform: 'uppercase' }}
            >
                Selected Projects
            </motion.h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' }}>
                {projects.map((proj, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="project-card"
                    >
                        <div style={{
                            height: '300px',
                            background: '#111',
                            borderRadius: '1rem',
                            marginBottom: '1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid var(--border)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div className="overlay" />
                            <span style={{ fontSize: '1.2rem', color: 'var(--secondary)', zIndex: 1 }}>{proj.title}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--secondary)' }}>{proj.category}</span>
                            <ExternalLink size={18} style={{ opacity: 0.5 }} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{proj.title}</h3>
                        <p style={{ color: 'var(--secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>{proj.desc}</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                            {proj.tags.map(tag => (
                                <span key={tag} className="tag">{tag}</span>
                            ))}
                        </div>
                    </motion.div>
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
        </section>
    )
}
