import { motion } from 'framer-motion';
import { Search, PenTool, Code, Rocket, ArrowRight } from 'lucide-react';

const Process = () => {
    const steps = [
        {
            id: 1,
            title: 'Descubrimiento',
            description: 'Analizamos a fondo tus objetivos, audiencia y competidores para definir el camino estratégico ideal.',
            icon: Search,
            color: '#60A5FA', // Blue
        },
        {
            id: 2,
            title: 'Diseño UX/UI',
            description: 'Creamos interfaces intuitivas y cautivadoras que reflejan la esencia de tu marca y enamoran a tus usuarios.',
            icon: PenTool,
            color: '#F472B6', // Pink
        },
        {
            id: 3,
            title: 'Desarrollo',
            description: 'Construimos tu plataforma con tecnología de vanguardia, asegurando velocidad, seguridad y escalabilidad.',
            icon: Code,
            color: '#34D399', // Emerald
        },
        {
            id: 4,
            title: 'Lanzamiento',
            description: 'Desplegamos tu proyecto con precisión y te acompañamos para asegurar un impacto inmediato en el mercado.',
            icon: Rocket,
            color: '#A78BFA', // Purple
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <section className="section-dark" style={{
            position: 'relative',
            padding: 'var(--spacing-4xl) 0',
            overflow: 'hidden',
        }}>
            {/* Dynamic Background */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `
          radial-gradient(circle at 15% 50%, rgba(62, 106, 225, 0.08) 0%, transparent 25%),
          radial-gradient(circle at 85% 30%, rgba(236, 72, 153, 0.08) 0%, transparent 25%)
        `,
                zIndex: 0,
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 'var(--spacing-3xl)' }}
                >
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.7))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        Cómo Trabajamos
                    </h2>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--color-text-muted)',
                        maxWidth: '700px',
                        margin: '0 auto',
                        lineHeight: 1.6,
                    }}>
                        Un proceso refinado para transformar ideas complejas en experiencias digitales excepcionales.
                    </p>
                </motion.div>

                {/* Steps Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                        position: 'relative',
                    }}
                >
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            style={{
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.08)',
                                borderRadius: '16px',
                                padding: '2.5rem',
                                position: 'relative',
                                overflow: 'hidden',
                                backdropFilter: 'blur(10px)',
                                transition: 'border-color 0.3s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = step.color;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                            }}
                        >
                            {/* Glow Effect on Hover */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                width: '150px',
                                height: '150px',
                                background: `radial-gradient(circle at top right, ${step.color}20, transparent 70%)`,
                                filter: 'blur(20px)',
                                zIndex: 0,
                            }} />

                            {/* Number */}
                            <div style={{
                                position: 'absolute',
                                top: '2rem',
                                right: '2rem',
                                fontSize: '4rem',
                                fontWeight: 800,
                                color: 'rgba(255, 255, 255, 0.03)',
                                lineHeight: 1,
                                userSelect: 'none',
                            }}>
                                0{step.id}
                            </div>

                            {/* Icon */}
                            <div style={{
                                width: '64px',
                                height: '64px',
                                borderRadius: '16px',
                                background: `linear-gradient(135deg, ${step.color}20, ${step.color}10)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '2rem',
                                border: `1px solid ${step.color}40`,
                                boxShadow: `0 8px 32px -8px ${step.color}30`,
                                position: 'relative',
                                zIndex: 1,
                            }}>
                                <step.icon size={32} color={step.color} />
                            </div>

                            {/* Content */}
                            <div style={{ position: 'relative', zIndex: 1 }}>
                                <h3 style={{
                                    fontSize: '1.5rem',
                                    marginBottom: '1rem',
                                    color: '#fff',
                                }}>
                                    {step.title}
                                </h3>
                                <p style={{
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    lineHeight: 1.7,
                                    fontSize: '1rem',
                                    marginBottom: '1.5rem',
                                }}>
                                    {step.description}
                                </p>

                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: step.color,
                                    fontWeight: 500,
                                    fontSize: '0.9rem',
                                }}>
                                    <span>Saber más</span>
                                    <ArrowRight size={16} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Connection Line (Desktop) */}
                <div className="connection-line" style={{
                    position: 'absolute',
                    top: '50%',
                    left: '0',
                    width: '100%',
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                    zIndex: 0,
                    display: 'none', // Hidden by default, could enable for laptop/desktop with media query
                }} />
            </div>
        </section>
    );
};

export default Process;
