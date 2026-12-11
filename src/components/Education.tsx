import type { ReactNode } from 'react';
import { GraduationCap, School, Code, Award } from 'lucide-react';

const education: {
    icon: ReactNode;
    degree: string;
    institution: string;
    detail: string;
    gpa: string;
}[] = [
        {
            icon: <GraduationCap size={40} />,
            degree: 'B.Sc. Computer Science',
            institution: 'RJS First Grade College, Bengaluru City University',
            detail: '2019 – 2022',
            gpa: 'GPA: 8.78 / 10',
        },
        {
            icon: <School size={40} />,
            degree: 'Intermediate — Mathematics, Physics, Chemistry, Biology',
            institution: 'Jawahar Navodaya Vidyalaya, Bellary, Karnataka',
            detail: '2017 – 2019',
            gpa: 'Score: 67%',
        },
    ];

const certifications: {
    icon: ReactNode;
    iconClass: string;
    name: string;
    org: string;
}[] = [
        {
            icon: <Code size={24} />,
            iconClass: 'cert-icon-indigo',
            name: 'Full Stack Web Development (MERN)',
            org: 'Vector India Institute, Hyderabad · 2023',
        },
        {
            icon: <Award size={24} />,
            iconClass: 'cert-icon-green',
            name: "NCC 'B' and 'C' Certificates",
            org: 'National Cadet Corps · 2022, 2023',
        },
    ];

export default function Education() {
    return (
        <>
            <section className="section" id="education">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Education</h2>
                    </div>
                    <div className="education-grid">
                        {education.map((edu, i) => (
                            <div className="edu-card" key={i}>
                                <div className="edu-icon">{edu.icon}</div>
                                <div className="edu-degree">{edu.degree}</div>
                                <div className="edu-institution">{edu.institution}</div>
                                <div className="edu-detail">{edu.detail}</div>
                                <span className="edu-gpa">{edu.gpa}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section" id="certifications" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Certifications</h2>
                    </div>
                    <div className="certs-grid">
                        {certifications.map((cert, i) => (
                            <div className="cert-card" key={i}>
                                <div className={`cert-icon ${cert.iconClass}`}>{cert.icon}</div>
                                <div>
                                    <div className="cert-name">{cert.name}</div>
                                    <div className="cert-org">{cert.org}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
