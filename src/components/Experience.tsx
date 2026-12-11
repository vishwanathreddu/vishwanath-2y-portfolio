const experiences = [
    {
        date: 'Feb 2024 – Present',
        role: 'Software Developer',
        company: 'Remiges Technologies Pvt. Ltd.',
        type: 'Full-time',
        items: [
            'CVL-KRA (Angular 19): Developed investor and intermediary onboarding, verification and compliance workflows for a SEBI-regulated KYC Registration Agency serving intermediaries.',
            'Integrated REST APIs; worked with backend developers on request/response contracts, validation rules and error codes.',
            'Implemented Keycloak SSO with role-based route guards and role-based UI across user roles.',
            'Built reusable components and HTTP interceptors, and optimized performance using lazy loading and OnPush change detection.',
            'PaRRVA (React 19): Built role-based dashboards for SEBI-registered Investment Advisers, Research Analysts and Trading Members.',
            'Developed multi-step enrollment with payment and e-Sign integration, plus optional JWE payload encryption.',
            'Built the admin module: user and role management, customer support, TAT/SLA tracking and intermediary reports.',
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
