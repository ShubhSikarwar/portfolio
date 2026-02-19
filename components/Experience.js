'use client'

import { motion } from 'framer-motion'

const jobs = [
    {
        company: "CloudScale Systems",
        role: "Principal Software Architect",
        period: "2021 — PRESENT",
        desc: "Led the migration of legacy monolithic payment systems to a microservices architecture handling 1M+ RPS. Optimized JVM parameters reducing latency by 40%."
    },
    {
        company: "FinTech Global",
        role: "Senior Staff Engineer",
        period: "2017 — 2021",
        desc: "Designed a high-frequency trading platform using Java 11, Kafka, and Cassandra. Mentored a team of 15+ engineers and established CI/CD best practices."
    },
    {
        company: "DataStream Corp",
        role: "Systems Engineer III",
        period: "2013 — 2017",
        desc: "Developed distributed data processing pipelines using Spring Boot and Apache Spark. Improved data throughput by 3x through reactive programming."
    }
]

export default function Experience() {
    return (
        <section className="section container" id="experience">
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                style={{ fontSize: '3rem', marginBottom: '4rem', textTransform: 'uppercase', letterSpacing: '-0.02em' }}
            >
                Experience
            </motion.h2>

            <div className="grid">
                {jobs.map((job, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="card"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                            background: 'transparent',
                            borderLeft: 'none',
                            borderRight: 'none',
                            borderTop: '1px solid var(--border)',
                            borderRadius: 0,
                            padding: '3rem 0'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '2rem', fontWeight: 600 }}>{job.role}</h3>
                                <p style={{ color: 'var(--secondary)', fontSize: '1.2rem' }}>{job.company}</p>
                            </div>
                            <span style={{ fontSize: '0.9rem', opacity: 0.5, letterSpacing: '0.1em' }}>{job.period}</span>
                        </div>
                        <p style={{ fontSize: '1.1rem', color: 'var(--secondary)', maxWidth: '800px', lineHeight: 1.6 }}>{job.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
