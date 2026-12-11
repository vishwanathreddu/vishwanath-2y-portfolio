import type { ReactNode } from 'react';
import { Layout, Server, Lock, Database, Terminal, Palette } from 'lucide-react';

type SkillCategory = {
    icon: ReactNode;
    iconClass: string;
    title: string;
    skills: { name: string; color: string }[];
};

const skillCategories: SkillCategory[] = [
    {
        icon: <Layout size={20} />,
        iconClass: 'icon-indigo',
        title: 'Frontend',
        skills: [
            { name: 'Angular 19', color: 'tag-indigo' },
            { name: 'React 19', color: 'tag-indigo' },
            { name: 'Next.js', color: 'tag-indigo' },
            { name: 'TypeScript', color: 'tag-indigo' },
            { name: 'JavaScript (ES6+)', color: 'tag-indigo' },
            { name: 'HTML5', color: 'tag-indigo' },
            { name: 'CSS3', color: 'tag-indigo' },
            { name: 'Signals', color: 'tag-purple' },
            { name: 'RxJS', color: 'tag-purple' },
            { name: 'Reactive Forms', color: 'tag-purple' },
        ],
    },
    {
        icon: <Server size={20} />,
        iconClass: 'icon-green',
        title: 'Backend',
        skills: [
            { name: 'Node.js', color: 'tag-green' },
            { name: 'Express.js', color: 'tag-green' },
            { name: 'REST API Design', color: 'tag-green' },
            { name: 'Middleware', color: 'tag-green' },
            { name: 'Multer', color: 'tag-green' },
            { name: 'JWT', color: 'tag-amber' },
        ],
    },
    {
        icon: <Lock size={20} />,
        iconClass: 'icon-amber',
        title: 'Auth & Security',
        skills: [
            { name: 'Keycloak SSO', color: 'tag-amber' },
            { name: 'OpenID Connect', color: 'tag-amber' },
            { name: 'TOTP 2FA', color: 'tag-amber' },
            { name: 'JWE Encryption', color: 'tag-orange' },
            { name: 'Role-Based Access', color: 'tag-orange' },
            { name: 'Token Management', color: 'tag-orange' },
        ],
    },
    {
        icon: <Database size={20} />,
        iconClass: 'icon-cyan',
        title: 'Databases',
        skills: [
            { name: 'MongoDB', color: 'tag-green' },
            { name: 'Mongoose', color: 'tag-green' },
            { name: 'MySQL', color: 'tag-cyan' },
            { name: 'PostgreSQL', color: 'tag-cyan' },
        ],
    },
    {
        icon: <Palette size={20} />,
        iconClass: 'icon-rose',
        title: 'UI Libraries',
        skills: [
            { name: 'PrimeNG', color: 'tag-rose' },
            { name: 'Angular Material', color: 'tag-indigo' },
            { name: 'Material UI', color: 'tag-indigo' },
            { name: 'Bootstrap 5', color: 'tag-purple' },
            { name: 'Tailwind CSS', color: 'tag-cyan' },
        ],
    },
    {
        icon: <Terminal size={20} />,
        iconClass: 'icon-purple',
        title: 'Tools',
        skills: [
            { name: 'Git / GitHub', color: 'tag-purple' },
            { name: 'VS Code', color: 'tag-indigo' },
            { name: 'Vite', color: 'tag-purple' },
            { name: 'Postman', color: 'tag-orange' },
            { name: 'Claude Code', color: 'tag-amber' },
            { name: 'GitHub Copilot', color: 'tag-cyan' },
        ],
    },
];

export default function Skills() {
    return (
        <section className="section" id="skills">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Skills & Technologies</h2>
                </div>
                <div className="skills-grid reveal">
                    {skillCategories.map((cat) => (
                        <div className="skill-category" key={cat.title}>
                            <div className="skill-cat-header">
                                <div className={`skill-cat-icon ${cat.iconClass}`}>
                                    {cat.icon}
                                </div>
                                <span className="skill-cat-title">{cat.title}</span>
                            </div>
                            <div className="skill-tags">
                                {cat.skills.map((s) => (
                                    <span className={`skill-tag ${s.color}`} key={s.name}>{s.name}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
