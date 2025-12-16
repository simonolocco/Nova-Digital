import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const AnimatedCounter = ({ end, duration = 2, suffix = '', prefix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let startTime;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / (duration * 1000);

            if (progress < 1) {
                setCount(Math.floor(end * progress));
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [isInView, end, duration]);

    return <span ref={ref}>{prefix}{count}{suffix}</span>;
};

const Specs = () => {
    const specs = [
        { label: 'Autonomía', value: 520, suffix: ' mi', description: 'Rango EPA estimado' },
        { label: 'Aceleración', value: 2.1, suffix: 's', description: '0-60 mph' },
        { label: 'Velocidad Máxima', value: 200, suffix: ' mph', description: 'Velocidad máxima' },
        { label: 'Potencia', value: 1020, suffix: ' HP', description: 'Potencia combinada' },
    ];

    const details = [
        { label: 'Tracción', value: 'Tri-Motor AWD' },
        { label: 'Batería', value: '120 kWh' },
        { label: 'Carga Rápida', value: '15 min para 200 mi' },
        { label: 'Peso', value: '2,150 kg' },
    ];

    return (
        <section id="specs" className="section-dark" style={{
            padding: 'var(--spacing-4xl) 0',
            position: 'relative',
        }}>
            {/* Grid Pattern */}
            <div className="grid-pattern grid-pattern-dark" />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    style={{
                        textAlign: 'center',
                        marginBottom: 'var(--spacing-3xl)',
                    }}
                >
                    <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-light)' }}>
                        Especificaciones
                    </h2>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'rgba(255, 255, 255, 0.6)',
                        maxWidth: '600px',
                        margin: '0 auto',
                    }}>
                        Rendimiento que redefine los límites
                    </p>
                </motion.div>

                {/* Main Specs Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '3rem',
                    marginBottom: 'var(--spacing-3xl)',
                    maxWidth: '1000px',
                    margin: '0 auto var(--spacing-3xl)',
                }}>
                    {specs.map((spec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            style={{
                                textAlign: 'center',
                                padding: '2rem 1rem',
                            }}
                        >
                            <div style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                                color: 'var(--color-text-light)',
                            }}>
                                <AnimatedCounter end={spec.value} suffix={spec.suffix} />
                            </div>
                            <div style={{
                                fontSize: '1.1rem',
                                fontWeight: 500,
                                marginBottom: '0.5rem',
                                color: 'var(--color-text-light)',
                            }}>
                                {spec.label}
                            </div>
                            <div style={{
                                fontSize: '0.9rem',
                                color: 'rgba(255, 255, 255, 0.5)',
                            }}>
                                {spec.description}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Divider Line */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                        height: '1px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        marginBottom: 'var(--spacing-3xl)',
                        transformOrigin: 'left',
                    }}
                />

                {/* Additional Details */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '2rem',
                        maxWidth: '900px',
                        margin: '0 auto',
                    }}
                >
                    {details.map((detail, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '1.5rem',
                                borderLeft: '2px solid rgba(255, 255, 255, 0.2)',
                            }}
                        >
                            <div style={{
                                fontSize: '0.85rem',
                                color: 'rgba(255, 255, 255, 0.5)',
                                marginBottom: '0.5rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>
                                {detail.label}
                            </div>
                            <div style={{
                                fontSize: '1.1rem',
                                fontWeight: 500,
                                color: 'var(--color-text-light)',
                            }}>
                                {detail.value}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Specs;
