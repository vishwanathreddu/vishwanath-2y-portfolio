const experiences = [
    {
        date: 'Feb 2024 – Present',
        role: 'Software Engineer',
        company: 'Remiges technolgies pvt ltd',
        type: 'Full-time',
        items: [
            'Architected and maintained enterprise-grade Angular & React SPAs used by 500+ internal users.',
            'Integrated Keycloak SSO with OAuth 2.0 / OIDC for secure authentication across multiple services.',
            'Built RESTful APIs using Node.js & Express, reducing API latency by 30%.',
            'Collaborated with cross-functional Agile teams to deliver features on tight sprint cycles.',
            'Led frontend refactoring initiative, improving code coverage from 40% to 78%.',
            'Designed role-based access control (RBAC) modules enforcing fine-grained permissions.',
        ],
    },
    // {
    //     date: 'Aug 2023 – Jun 2024',
    //     role: 'Software Engineer Intern',
    //     company: 'Avi Tech India Pvt Ltd',
    //     type: 'Internship',
    //     items: [
    //         'Developed reusable UI component library in Angular, accelerating new feature delivery by 25%.',
    //         'Assisted in migrating legacy jQuery codebase to Angular 15, improving maintainability.',
    //         'Wrote unit tests using Jasmine & Karma, increasing test coverage on owned modules.',
    //         'Participated in code reviews and adopted best practices for scalable frontend architecture.',
    //     ],
    // },
];

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Work Experience</h2>
                </div>
                <div className="timeline">
                    {experiences.map((exp, i) => (
                        <div className="timeline-item reveal" key={i}>
                            <div className="timeline-date">{exp.date}</div>
                            <div className="timeline-role">{exp.role}</div>
                            <div className="timeline-company">
                                {exp.company}
                                <span style={{
                                    marginLeft: '0.75rem',
                                    fontSize: '0.75rem',
                                    padding: '0.15rem 0.6rem',
                                    borderRadius: '100px',
                                    background: 'rgba(99,102,241,0.1)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-muted)',
                                    fontFamily: "'Fira Code', monospace",
                                }}>{exp.type}</span>
                            </div>
                            <div className="timeline-card">
                                <ul className="timeline-list">
                                    {exp.items.map((item, j) => (
                                        <li key={j}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
