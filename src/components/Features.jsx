import { motion } from 'framer-motion';
import { Cpu, Shield, Zap, Radio, Camera, Music } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: <Cpu size={32} strokeWidth={1.5} />,
            title: 'Autopilot Avanzado',
            description: 'Conducción autónoma de nivel 4 con inteligencia artificial de última generación',
        },
        {
            icon: <Shield size={32} strokeWidth={1.5} />,
            title: 'Seguridad Máxima',
            description: 'Calificación de 5 estrellas con estructura reforzada y sistemas de protección activa',
        },
        {
            icon: <Zap size={32} strokeWidth={1.5} />,
            title: 'Rendimiento Extremo',
            description: 'Aceleración instantánea con 1020 HP de potencia combinada',
        },
        {
            icon: <Radio size={32} strokeWidth={1.5} />,
            title: 'Actualizaciones OTA',
            description: 'Mejoras continuas del software entregadas directamente a tu vehículo',
        },
        {
            icon: <Camera size={32} strokeWidth={1.5} />,
            title: 'Cámaras 360°',
            description: 'Visión completa con 12 cámaras y sensores ultrasónicos',
        },
        {
            icon: <Music size={32} strokeWidth={1.5} />,
            title: 'Audio Premium',
            description: 'Sistema inmersivo con 22 altavoces y cancelación de ruido',
        },
    ];

    return (
        <section id="features" style={{
            padding: 'var(--spacing-4xl) 0',
            background: 'var(--color-bg-primary)',
        }}>
            <div className="container">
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
                    <h2 style={{ marginBottom: '1rem' }}>
                        Características
                    </h2>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--color-text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto',
                    }}>
                        Tecnología diseñada para transformar cada viaje
                    </p>
                </motion.div>

                {/* Features Grid - Asymmetric Layout */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '1px',
                    background: 'var(--color-border)',
                    border: '1px solid var(--color-border)',
                }}>
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            whileHover={{ backgroundColor: 'var(--color-bg-secondary)' }}
                            style={{
                                padding: '3rem 2rem',
                                background: 'var(--color-bg-primary)',
                                transition: 'background-color 0.3s ease',
                            }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                style={{
                                    marginBottom: '1.5rem',
                                    color: 'var(--color-text-primary)',
                                }}
                            >
                                {feature.icon}
                            </motion.div>

                            <h3 style={{
                                fontSize: '1.3rem',
                                marginBottom: '0.75rem',
                                fontWeight: 600,
                            }}>
                                {feature.title}
                            </h3>

                            <p style={{
                                color: 'var(--color-text-secondary)',
                                lineHeight: 1.6,
                                fontSize: '0.95rem',
                            }}>
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
