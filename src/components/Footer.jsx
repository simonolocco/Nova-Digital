import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    const navigation = {
        product: ['Modelos', 'Inventario', 'Usados', 'Comparar'],
        company: ['Sobre Nosotros', 'Carreras', 'Prensa', 'Blog'],
        support: ['Ayuda', 'Contacto', 'Centros de Servicio', 'FAQ'],
        legal: ['Privacidad', 'Términos', 'Cookies'],
    };

    const socialLinks = [
        { icon: <Twitter size={18} strokeWidth={1.5} />, href: '#', label: 'Twitter' },
        { icon: <Linkedin size={18} strokeWidth={1.5} />, href: '#', label: 'LinkedIn' },
        { icon: <Github size={18} strokeWidth={1.5} />, href: '#', label: 'GitHub' },
        { icon: <Mail size={18} strokeWidth={1.5} />, href: '#', label: 'Email' },
    ];

    return (
        <footer style={{
            padding: 'var(--spacing-3xl) 0 var(--spacing-xl)',
            borderTop: '1px solid var(--color-border)',
            background: 'var(--color-bg-primary)',
        }}>
            <div className="container">
                {/* Main Footer Content */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '3rem',
                    marginBottom: 'var(--spacing-2xl)',
                    textAlign: 'center',
                }}>
                    {/* Product Links */}
                    <div>
                        <h4 style={{
                            marginBottom: '1.25rem',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: 'var(--color-text-primary)'
                        }}>
                            Producto
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {navigation.product.map((item, index) => (
                                <li key={index} style={{ marginBottom: '0.75rem' }}>
                                    <a
                                        href="#"
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            textDecoration: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--color-text-primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-secondary)'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 style={{
                            marginBottom: '1.25rem',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: 'var(--color-text-primary)'
                        }}>
                            Compañía
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {navigation.company.map((item, index) => (
                                <li key={index} style={{ marginBottom: '0.75rem' }}>
                                    <a
                                        href="#"
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            textDecoration: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--color-text-primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-secondary)'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 style={{
                            marginBottom: '1.25rem',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: 'var(--color-text-primary)'
                        }}>
                            Soporte
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {navigation.support.map((item, index) => (
                                <li key={index} style={{ marginBottom: '0.75rem' }}>
                                    <a
                                        href="#"
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            textDecoration: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--color-text-primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-secondary)'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h4 style={{
                            marginBottom: '1.25rem',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: 'var(--color-text-primary)'
                        }}>
                            Legal
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {navigation.legal.map((item, index) => (
                                <li key={index} style={{ marginBottom: '0.75rem' }}>
                                    <a
                                        href="#"
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            textDecoration: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--color-text-primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-secondary)'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div style={{
                    height: '1px',
                    background: 'var(--color-border)',
                    marginBottom: 'var(--spacing-xl)',
                }} />

                {/* Bottom Footer */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1.5rem',
                }}>
                    {/* Copyright */}
                    <p style={{
                        color: 'var(--color-text-muted)',
                        fontSize: '0.85rem',
                        margin: 0,
                    }}>
                        © 2024 Nexus Motors. Todos los derechos reservados.
                    </p>

                    {/* Social Links */}
                    <div style={{
                        display: 'flex',
                        gap: '1.5rem',
                    }}>
                        {socialLinks.map((link, index) => (
                            <motion.a
                                key={index}
                                href={link.href}
                                whileHover={{ y: -2 }}
                                style={{
                                    color: 'var(--color-text-secondary)',
                                    transition: 'color 0.2s',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                                aria-label={link.label}
                            >
                                {link.icon}
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
