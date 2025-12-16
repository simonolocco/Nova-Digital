import { motion } from 'framer-motion';
import { Code, Palette, Rocket, Users, Zap, Target, ArrowUpRight } from 'lucide-react';

const Services = () => {
    const services = [
        {
            icon: Code,
            title: 'Desarrollo Web',
            description: 'Aplicaciones web modernas y escalables con las últimas tecnologías.',
            color: '#3B82F6', // Blue
        },
        {
            icon: Palette,
            title: 'Diseño UI/UX',
            description: 'Interfaces intuitivas que combinan estética con funcionalidad.',
            color: '#EC4899', // Pink
        },
        {
            icon: Rocket,
            title: 'Estrategia Digital',
            description: 'Planificación integral para alcanzar tus objetivos de negocio.',
            color: '#8B5CF6', // Violet
        },
        {
            icon: Users,
            title: 'Branding',
            description: 'Identidades de marca memorables que conectan con tu audiencia.',
            color: '#F59E0B', // Amber
        },
        {
            icon: Zap,
            title: 'Optimización',
            description: 'Mejora continua del rendimiento y experiencia de usuario.',
            color: '#10B981', // Emerald
        },
        {
            icon: Target,
            title: 'Consultoría',
            description: 'Asesoramiento experto para decisiones tecnológicas estratégicas.',
            color: '#EF4444', // Red
        },
    ];

    return (
        <section id="services" style={{
            padding: 'var(--spacing-4xl) 0',
            background: 'var(--color-bg-primary)',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Subtle Background Decoration */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at 0% 0%, rgba(62, 106, 225, 0.03) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.03) 0%, transparent 50%)',
                pointerEvents: 'none',
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        maxWidth: '700px',
                        marginBottom: 'var(--spacing-3xl)',
                    }}
                >
                    <h2 style={{
                        marginBottom: '1rem',
                        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                        letterSpacing: '-0.02em'
                    }}>
                        Lo que hacemos
                    </h2>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--color-text-secondary)',
                        lineHeight: 1.6,
                    }}>
                        Servicios integrales para llevar tu presencia digital al siguiente nivel.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '2rem',
                }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="service-card"
                            style={{
                                padding: '2.5rem',
                                background: '#fff',
                                borderRadius: '16px',
                                border: '1px solid rgba(0,0,0,0.05)',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%',
                            }}
                        >
                            <div style={{
                                marginBottom: '1.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}>
                                <div style={{
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: '12px',
                                    background: `${service.color}15`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: service.color,
                                }}>
                                    <service.icon size={28} strokeWidth={2} />
                                </div>

                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    whileHover={{ opacity: 1, x: 0 }}
                                    style={{ color: 'var(--color-text-muted)' }}
                                >
                                    <ArrowUpRight size={20} />
                                </motion.div>
                            </div>

                            <h3 style={{
                                fontSize: '1.5rem',
                                marginBottom: '1rem',
                                fontWeight: 600,
                                color: 'var(--color-text-primary)',
                            }}>
                                {service.title}
                            </h3>

                            <p style={{
                                color: 'var(--color-text-secondary)',
                                lineHeight: 1.6,
                                fontSize: '1rem',
                                marginBottom: '1rem',
                                flexGrow: 1,
                            }}>
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
