import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: '#ffffff',
        }}>
            {/* Animated Grid Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)
        `,
                backgroundSize: '60px 60px',
                zIndex: 0,
            }} />

            {/* Floating Elements */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                style={{
                    position: 'absolute',
                    top: '15%',
                    right: '10%',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    zIndex: 0,
                }}
            />

            <motion.div
                animate={{
                    y: [0, 20, 0],
                    rotate: [0, -5, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                }}
                style={{
                    position: 'absolute',
                    bottom: '10%',
                    left: '5%',
                    width: '400px',
                    height: '400px',
                    borderRadius: '30%',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    zIndex: 0,
                }}
            />

            {/* Content */}
            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    style={{
                        maxWidth: '900px',
                        margin: '0 auto',
                        textAlign: 'center',
                    }}
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1.25rem',
                            border: '1px solid var(--color-border)',
                            borderRadius: '50px',
                            marginBottom: '2rem',
                            fontSize: '0.9rem',
                            color: 'var(--color-text-secondary)',
                        }}
                    >
                        <Sparkles size={16} />
                        <span>Diseño que inspira</span>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        style={{
                            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                            lineHeight: 1.1,
                            marginBottom: '1.5rem',
                            fontWeight: 700,
                            letterSpacing: '-0.03em',
                        }}
                    >
                        Creamos experiencias
                        <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #000 0%, #666 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            digitales únicas
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        style={{
                            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                            color: 'var(--color-text-secondary)',
                            marginBottom: '3rem',
                            lineHeight: 1.6,
                            maxWidth: '700px',
                            margin: '0 auto 3rem',
                        }}
                    >
                        Transformamos ideas en productos digitales excepcionales
                        que conectan con las personas
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        style={{
                            display: 'flex',
                            gap: '1rem',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                        }}
                    >
                        <motion.button
                            whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
                            whileTap={{ scale: 0.98 }}
                            className="btn btn-primary"
                            style={{
                                padding: '1rem 2.5rem',
                                fontSize: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                            }}
                        >
                            Ver nuestro trabajo
                            <ArrowRight size={18} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="btn btn-secondary"
                            style={{
                                padding: '1rem 2.5rem',
                                fontSize: '1rem',
                            }}
                        >
                            Contactar
                        </motion.button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 'clamp(2rem, 5vw, 4rem)',
                            marginTop: '5rem',
                            flexWrap: 'wrap',
                        }}
                    >
                        <div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>150+</div>
                            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Proyectos</div>
                        </div>
                        <div style={{ color: 'var(--color-border)' }}>|</div>
                        <div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>50+</div>
                            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Clientes</div>
                        </div>
                        <div style={{ color: 'var(--color-border)' }}>|</div>
                        <div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>8</div>
                            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Años</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                style={{
                    position: 'absolute',
                    bottom: '2rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                }}
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{
                        width: '24px',
                        height: '40px',
                        border: '2px solid var(--color-text-primary)',
                        borderRadius: '12px',
                        position: 'relative',
                    }}
                >
                    <motion.div
                        animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        style={{
                            width: '4px',
                            height: '8px',
                            background: 'var(--color-text-primary)',
                            borderRadius: '2px',
                            position: 'absolute',
                            top: '6px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                        }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
