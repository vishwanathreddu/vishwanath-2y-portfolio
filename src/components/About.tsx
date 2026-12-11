import type { ReactNode } from 'react';
import { Building2, ShieldCheck, Rocket, Code2, Zap, Briefcase } from 'lucide-react';

const highlights: { icon: ReactNode; text: string }[] = [
    { icon: <Building2 size={20} />, text: 'Enterprise web applications in the fintech & KYC compliance domain' },
    { icon: <ShieldCheck size={20} />, text: 'Keycloak SSO, TOTP two-factor authentication & JWE-encrypted API payloads' },
    { icon: <Rocket size={20} />, text: 'Built platforms for SEBI-regulated KYC registration & investment advisory' },
    { icon: <Code2 size={20} />, text: 'Strong focus on clean code, architecture & performance' },
];

export default function About() {
    return (
        <section className="section" id="about">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Who I Am</h2>
                </div>

                <div className="about-grid reveal">
                    <div className="about-image-wrapper">
                        <div className="about-avatar">
                            <span className="about-avatar-text">VR</span>
                        </div>
                        <div className="about-floating-badge badge-1"><Zap size={14} style={{ display: 'inline', marginRight: '4px' }} /> 3 Years XP</div>
                        <div className="about-floating-badge badge-2"><Briefcase size={14} style={{ display: 'inline', marginRight: '4px' }} /> Enterprise Dev</div>
                    </div>

                    <div className="about-content">
                        <h3>Building the Web, One Component at a Time</h3>
                        <p>
                            I'm <strong style={{ color: 'var(--text-primary)' }}>Vishwanath Reddy</strong> — a Full Stack Developer
                            passionate about crafting secure, high-performance enterprise applications.
                            With 3 years of professional experience in the fintech and KYC compliance domain,
                            I work primarily in Angular 19, with production work in React 19, and build
                            full-stack applications with Node.js, Express and MongoDB.
                        </p>
                        <p>
                            I thrive at the intersection of great UX and solid architecture. Whether integrating
                            Keycloak SSO, designing RESTful APIs, or optimising complex UI workflows —
                            I bring precision and care to every layer of the stack.
                        </p>
                        <p>
                            Currently based in <strong style={{ color: 'var(--primary-light)' }}>India 🇮🇳</strong> and
                            open to full-time or contract roles globally.
                        </p>

                        <div className="about-highlights">
                            {highlights.map((item, i) => (
                                <div className="highlight-item" key={i}>
                                    <div className="highlight-icon">
                                        {item.icon}
                                    </div>
                                    <span>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
