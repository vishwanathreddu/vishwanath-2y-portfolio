import type { ReactNode } from 'react';
import { Layout, Server, Lock, Database, Terminal, CheckCircle2 } from 'lucide-react';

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
            { name: 'React.js', color: 'tag-indigo' },
            { name: 'Angular', color: 'tag-indigo' },
            { name: 'TypeScript', color: 'tag-indigo' },
            { name: 'JavaScript (ES6+)', color: 'tag-indigo' },
            { name: 'HTML5', color: 'tag-indigo' },
            { name: 'CSS3 / SCSS', color: 'tag-indigo' },
            { name: 'Redux / NgRx', color: 'tag-purple' },
            { name: 'RxJS', color: 'tag-purple' },
        ],
    },
    {
        icon: <Server size={20} />,
        iconClass: 'icon-green',
        title: 'Backend',
        skills: [
            { name: 'Node.js', color: 'tag-green' },
            { name: 'Express.js', color: 'tag-green' },
            { name: 'REST APIs', color: 'tag-green' },
            { name: 'JWT / OAuth2', color: 'tag-amber' },
        ],
    },
    {
        icon: <Lock size={20} />,
        iconClass: 'icon-amber',
        title: 'Auth & Security',
        skills: [
            { name: 'Keycloak SSO', color: 'tag-amber' },
            { name: 'OpenID Connect', color: 'tag-amber' },
            { name: 'Role-Based Access', color: 'tag-orange' },
            { name: 'Token Management', color: 'tag-orange' },
        ],
    },
    {
        icon: <Database size={20} />,
        iconClass: 'icon-cyan',
        title: 'Databases',
        skills: [
            { name: 'PostgreSQL', color: 'tag-cyan' },
            { name: 'MongoDB', color: 'tag-green' },
            { name: 'MySQL', color: 'tag-cyan' },
        ],
    },
    {
        icon: <Terminal size={20} />,
        iconClass: 'icon-purple',
        title: 'DevOps & Tools',
        skills: [
            { name: 'Git / GitHub', color: 'tag-purple' },
            { name: 'Docker', color: 'tag-cyan' },
            { name: 'Linux', color: 'tag-amber' },
            { name: 'Postman', color: 'tag-orange' },
            { name: 'VS Code', color: 'tag-indigo' },
        ],
    },
    {
        icon: <CheckCircle2 size={20} />,
        iconClass: 'icon-rose',
        title: 'Testing & Practices',
        skills: [
            { name: 'Agile / Scrum', color: 'tag-purple' },
            { name: 'CI/CD', color: 'tag-green' },
            { name: 'Code Review', color: 'tag-indigo' },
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
