import type { ReactNode } from 'react';
import { ShieldCheck, BarChart2, Activity, ExternalLink } from 'lucide-react';

const projects: {
    icon: ReactNode;
    iconClass: string;
    borderClass: string;
    title: string;
    company: string;
    desc: string;
    tech: string[];
    techColors: string[];
    github: string;
}[] = [
        {
            icon: <ShieldCheck size={28} />,
            iconClass: 'proj-icon-indigo',
            borderClass: 'project-border-indigo',
            title: 'CVL-KRA: KYC Registration Agency',
            company: '@ Remiges Technologies',
            desc: 'Investor and intermediary onboarding, verification and compliance workflows for a SEBI-regulated KYC Registration Agency. Keycloak SSO with role-based route guards and role-based UI, reusable components, HTTP interceptors, lazy loading and OnPush change detection.',
            tech: ['Angular 19', 'TypeScript', 'RxJS', 'Keycloak', 'REST APIs'],
            techColors: ['tag-indigo', 'tag-indigo', 'tag-purple', 'tag-amber', 'tag-green'],
            github: 'https://github.com/vishwanathreddu',
        },
        {
            icon: <BarChart2 size={28} />,
            iconClass: 'proj-icon-cyan',
            borderClass: 'project-border-cyan',
            title: 'PaRRVA: Investment Advisory & Research Platform',
            company: '@ Remiges Technologies',
            desc: 'Role-based dashboards for SEBI-registered Investment Advisers, Research Analysts and Trading Members. Multi-step enrollment with payment and e-Sign integration, optional JWE payload encryption, and an admin module for user and role management, customer support, TAT/SLA tracking and intermediary reports.',
            tech: ['React 19', 'TypeScript', 'Vite', 'JWE'],
            techColors: ['tag-indigo', 'tag-indigo', 'tag-purple', 'tag-amber'],
            github: 'https://github.com/vishwanathreddu',
        },
        {
            icon: <Activity size={28} />,
            iconClass: 'proj-icon-green',
            borderClass: 'project-border-green',
            title: 'Hospital Management System (MERN)',
            company: '@ Full Stack Project',
            desc: 'Full-stack hospital system with role-based modules for admin, doctors, nurses, reception, pharmacy, laboratory and patients. Express 5 REST API with JWT access/refresh tokens, bcrypt and central error handling; MongoDB transactions and unique/partial indexes prevent double-booked appointments and beds; React frontend with role-based routes and automatic token refresh.',
            tech: ['React', 'Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'Tailwind CSS'],
            techColors: ['tag-indigo', 'tag-green', 'tag-green', 'tag-green', 'tag-cyan', 'tag-cyan'],
            github: 'https://github.com/vishwanathreddu',
        },
    ];

export default function Projects() {
    return (
        <section className="section" id="projects">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Featured Projects</h2>
                </div>
                <div className="projects-grid reveal">
                    {projects.map((p, i) => (
                        <div className={`project-card ${p.borderClass}`} key={i}>
                            <div className="project-header">
                                <div className={`project-icon ${p.iconClass}`}>{p.icon}</div>
                                <div className="project-links">
                                    <a
                                        className="project-link"
                                        href={p.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        title="View on GitHub"
                                    >
                                        <ExternalLink size={18} />
                                    </a>
                                </div>
                            </div>
                            <div>
                                <div className="project-title">{p.title}</div>
                                <div className="project-company">{p.company}</div>
                            </div>
                            <p className="project-desc">{p.desc}</p>
                            <div className="project-tech">
                                {p.tech.map((t, j) => (
                                    <span className={`tech-tag ${p.techColors[j]}`} key={t}>{t}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
