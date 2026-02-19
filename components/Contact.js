'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Twitter } from 'lucide-react'

export default function Contact() {
    return (
        <footer className="section container" id="contact" style={{ minHeight: '60vh', justifyContent: 'flex-end', paddingBottom: '4rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <p style={{ fontSize: '1.2rem', color: 'var(--secondary)', marginBottom: '1rem' }}>Interested in working together?</p>
                    <h2 style={{ fontSize: 'clamp(2rem, 8vw, 6rem)', fontWeight: 700, letterSpacing: '-0.04em' }}>
                        <a href="mailto:alexander@vance.dev" style={{ textDecoration: 'underline', textUnderlineOffset: '10px' }}>
                            LET'S CONNECT
                        </a>
                    </h2>
                </motion.div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <a href="#" className="social-link"><Github size={20} /></a>
                        <a href="#" className="social-link"><Linkedin size={20} /></a>
                        <a href="#" className="social-link"><Twitter size={20} /></a>
                        <a href="#" className="social-link"><Mail size={20} /></a>
                    </div>
                    <p style={{ fontSize: '0.8rem', opacity: 0.5, letterSpacing: '0.1em' }}>
                        © {new Date().getFullYear()} ALEXANDER VANCE. BUILT WITH NEXT.JS & MOTION.
                    </p>
                </div>
            </div>

            <style jsx>{`
        .social-link {
          opacity: 0.5;
          transition: opacity 0.3s ease;
        }
        .social-link:hover {
          opacity: 1;
        }
      `}</style>
        </footer>
    )
}
