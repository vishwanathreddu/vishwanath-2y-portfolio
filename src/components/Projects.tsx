import type { ReactNode } from 'react';
import { Lock, BarChart2, Activity, Component, ExternalLink } from 'lucide-react';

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
            icon: <Lock size={28} />,
            iconClass: 'proj-icon-indigo',
            borderClass: 'project-border-indigo',
            title: 'Enterprise SSO Platform',
            company: '@ Marlabs Inc.',
            desc: 'Built a centralised Single Sign-On platform integrating Keycloak with multiple enterprise applications. Enabled seamless, secure authentication for 500+ users across departments using OAuth 2.0 and OIDC standards.',
            tech: ['Keycloak', 'Angular', 'Node.js', 'OAuth 2.0', 'OIDC', 'PostgreSQL'],
            techColors: ['tag-amber', 'tag-indigo', 'tag-green', 'tag-amber', 'tag-amber', 'tag-cyan'],
            github: 'https://github.com/vishwanathreddu',
        },
        {
            icon: <BarChart2 size={28} />,
            iconClass: 'proj-icon-cyan',
            borderClass: 'project-border-cyan',
            title: 'Analytics Dashboard',
            company: '@ Marlabs Inc.',
            desc: 'Developed a real-time analytics and reporting dashboard with interactive charts, role-based data views, and export capabilities. Dramatically reduced time-to-insight for operations teams.',
            tech: ['React', 'TypeScript', 'Node.js', 'ChartJS', 'Redux', 'PostgreSQL'],
            techColors: ['tag-indigo', 'tag-indigo', 'tag-green', 'tag-cyan', 'tag-purple', 'tag-cyan'],
            github: 'https://github.com/vishwanathreddu',
        },
        {
            icon: <Activity size={28} />,
            iconClass: 'proj-icon-amber',
            borderClass: 'project-border-amber',
            title: 'Task & Workflow Manager',
            company: '@ Marlabs Inc.',
            desc: 'Engineered a project management tool with drag-and-drop Kanban boards, real-time collaboration with WebSockets, email notifications, and Gantt chart views for enterprise team productivity.',
            tech: ['Angular', 'NestJS', 'WebSockets', 'MongoDB', 'Redis', 'Docker'],
            techColors: ['tag-indigo', 'tag-purple', 'tag-cyan', 'tag-green', 'tag-rose', 'tag-cyan'],
            github: 'https://github.com/vishwanathreddu',
        },
        {
            icon: <Component size={28} />,
            iconClass: 'proj-icon-green',
            borderClass: 'project-border-green',
            title: 'Angular Component Library',
            company: '@ Open Source',
            desc: 'Designed and published a reusable component library for Angular enterprise apps, including form builders, data tables, modals, and accessibility-compliant elements — used across 3 internal products.',
            tech: ['Angular', 'TypeScript', 'SCSS', 'Jasmine', 'Karma', 'Storybook'],
            techColors: ['tag-indigo', 'tag-indigo', 'tag-purple', 'tag-rose', 'tag-rose', 'tag-amber'],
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
