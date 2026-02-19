'use client'

import { motion } from 'framer-motion'
import { Cpu, Server, Shield, Zap, Globe, Database } from 'lucide-react'

const skillCategories = [
    {
        title: "Core JVM",
        skills: ["Java 8-21", "Spring Boot", "JVM Tuning", "Concurrency"],
        icon: <Cpu size={24} />,
        size: "span 6"
    },
    {
        title: "Architecture",
        skills: ["Microservices", "Event-Driven", "DDD", "Cloud Native"],
        icon: <Server size={24} />,
        size: "span 6"
    },
    {
        title: "Infrastructure",
        skills: ["AWS", "Kubernetes", "Docker", "Terraform"],
        icon: <Globe size={24} />,
        size: "span 4"
    },
    {
        title: "Data",
        skills: ["PostgreSQL", "Cassandra", "Kafka", "Redis"],
        icon: <Database size={24} />,
        size: "span 8"
    }
]

export default function Skills() {
    return (
        <section className="section container" id="skills">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                style={{ fontSize: '3rem', marginBottom: '4rem', textTransform: 'uppercase' }}
            >
                Expertise
            </motion.h2>

            <div className="bento-grid">
                {skillCategories.map((cat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="card"
                        style={{ gridColumn: cat.size }}
                    >
                        <div style={{ marginBottom: '2rem', color: 'var(--secondary)' }}>{cat.icon}</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{cat.title}</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                            {cat.skills.map(skill => (
                                <span key={skill} className="tag">{skill}</span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
