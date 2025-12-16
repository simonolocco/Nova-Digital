import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
    return (
        <section style={{
            padding: 'var(--spacing-4xl) 0',
            background: 'var(--color-bg-secondary)',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Decorative Elements */}
            <motion.div
                animate={{
                    rotate: [0, 360],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: 'linear',
                }}
                style={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-5%',
                    width: '500px',
                    height: '500px',
                    borderRadius: '30%',
                    border: '1px solid rgba(0,0,0,0.05)',
                    zIndex: 0,
                }}
            />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                        maxWidth: '800px',
                        margin: '0 auto',
                        textAlign: 'center',
                    }}
                >
                    {/* Headline */}
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        marginBottom: '1.5rem',
                        lineHeight: 1.2,
                    }}>
                        ¿Listo para crear algo
                        <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #000 0%, #666 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            extraordinario?
                        </span>
                    </h2>

                    {/* Subtext */}
                    <p style={{
                        fontSize: '1.2rem',
                        color: 'var(--color-text-secondary)',
                        marginBottom: '3rem',
                        lineHeight: 1.6,
                    }}>
                        Conversemos sobre tu próximo proyecto y cómo podemos ayudarte a alcanzar tus objetivos
                    </p>

                    {/* CTA Button */}
                    <motion.button
                        whileHover={{
                            scale: 1.02,
                            boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="btn btn-primary"
                        style={{
                            padding: '1.25rem 3rem',
                            fontSize: '1.1rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                        }}
                    >
                        Comenzar un proyecto
                        <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <ArrowRight size={20} />
                        </motion.div>
                    </motion.button>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        style={{
                            marginTop: '3rem',
                            paddingTop: '3rem',
                            borderTop: '1px solid var(--color-border)',
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '3rem',
                            flexWrap: 'wrap',
                            fontSize: '0.95rem',
                            color: 'var(--color-text-secondary)',
                        }}
                    >
                        <div>
                            <div style={{ marginBottom: '0.25rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                                Email
                            </div>
                            <a href="mailto:hola@novadigital.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                                hola@novadigital.com
                            </a>
                        </div>
                        <div>
                            <div style={{ marginBottom: '0.25rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                                Teléfono
                            </div>
                            <a href="tel:+1234567890" style={{ color: 'inherit', textDecoration: 'none' }}>
                                +54 (11) 1234-5678
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
