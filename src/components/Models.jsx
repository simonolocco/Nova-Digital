import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Models = () => {
    const models = [
        {
            name: 'Standard Range',
            price: '$79,990',
            range: '350 mi',
            acceleration: '3.9s',
            topSpeed: '155 mph',
            features: [
                'Motor dual AWD',
                'Batería de 85 kWh',
                'Autopilot básico',
                'Interior premium',
                'Carga rápida 250kW',
            ],
        },
        {
            name: 'Long Range',
            price: '$94,990',
            range: '520 mi',
            acceleration: '2.8s',
            topSpeed: '175 mph',
            popular: true,
            features: [
                'Tri-motor AWD',
                'Batería de 120 kWh',
                'Autopilot avanzado',
                'Interior de lujo',
                'Carga rápida 350kW',
                'Sistema de audio premium',
            ],
        },
        {
            name: 'Performance',
            price: '$114,990',
            range: '480 mi',
            acceleration: '2.1s',
            topSpeed: '200 mph',
            features: [
                'Tri-motor AWD mejorado',
                'Batería de 120 kWh',
                'Autopilot completo',
                'Interior carbono',
                'Carga rápida 350kW',
                'Sistema de audio Hi-Fi',
                'Modo Track',
                'Suspensión adaptativa',
            ],
        },
    ];

    return (
        <section id="models" className="section-gray" style={{
            padding: 'var(--spacing-4xl) 0',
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
                        Modelos
                    </h2>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--color-text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto',
                    }}>
                        Elige la versión perfecta para ti
                    </p>
                </motion.div>

                {/* Models Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto',
                }}>
                    {models.map((model, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            style={{
                                background: 'var(--color-bg-primary)',
                                border: model.popular ? '2px solid var(--color-text-primary)' : '1px solid var(--color-border)',
                                padding: '2.5rem 2rem',
                                position: 'relative',
                                transition: 'all 0.3s ease',
                            }}
                        >
                            {/* Popular Badge */}
                            {model.popular && (
                                <div style={{
                                    position: 'absolute',
                                    top: '-12px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    background: 'var(--color-text-primary)',
                                    color: 'var(--color-text-light)',
                                    padding: '0.4rem 1.2rem',
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    letterSpacing: '0.1em',
                                }}>
                                    POPULAR
                                </div>
                            )}

                            {/* Model Name */}
                            <h3 style={{
                                fontSize: '1.5rem',
                                marginBottom: '0.5rem',
                                fontWeight: 600,
                            }}>
                                {model.name}
                            </h3>

                            {/* Price */}
                            <div style={{
                                fontSize: '2rem',
                                fontWeight: 700,
                                marginBottom: '2rem',
                            }}>
                                {model.price}
                            </div>

                            {/* Quick Specs */}
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, 1fr)',
                                gap: '1rem',
                                marginBottom: '2rem',
                                paddingBottom: '2rem',
                                borderBottom: '1px solid var(--color-border)',
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Autonomía
                                    </div>
                                    <div style={{ fontSize: '1rem', fontWeight: 600 }}>
                                        {model.range}
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        0-60
                                    </div>
                                    <div style={{ fontSize: '1rem', fontWeight: 600 }}>
                                        {model.acceleration}
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Máx
                                    </div>
                                    <div style={{ fontSize: '1rem', fontWeight: 600 }}>
                                        {model.topSpeed}
                                    </div>
                                </div>
                            </div>

                            {/* Features List */}
                            <div style={{ marginBottom: '2rem' }}>
                                {model.features.map((feature, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            marginBottom: '0.75rem',
                                            color: 'var(--color-text-secondary)',
                                            fontSize: '0.9rem',
                                        }}
                                    >
                                        <Check size={16} strokeWidth={2} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={model.popular ? 'btn btn-primary' : 'btn btn-secondary'}
                                style={{
                                    width: '100%',
                                }}
                            >
                                Configurar
                            </motion.button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Models;
