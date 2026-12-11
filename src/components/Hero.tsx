import { useEffect, useState } from 'react';
import { Mail, Rocket, Github } from 'lucide-react';

const roles = [
    'Full Stack Developer',
    'MEAN Stack Developer',
    'MERN Stack Developer',
    'Angular & React Developer',
    'Node.js Developer',
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [typing, setTyping] = useState(true);

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;
        const current = roles[roleIndex];

        if (typing) {
            if (displayed.length < current.length) {
                timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
            } else {
                timeout = setTimeout(() => setTyping(false), 2000);
            }
        } else {
            if (displayed.length > 0) {
                timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
            } else {
                timeout = setTimeout(() => {
                    setRoleIndex((i) => (i + 1) % roles.length);
                    setTyping(true);
                }, 300);
            }
        }
        return () => clearTimeout(timeout);
    }, [displayed, typing, roleIndex]);

    const scrollTo = (id: string) =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section className="hero" id="home">
            <div className="hero-bg" />
            <div className="hero-grid" />
            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="dot" />
                        Available for opportunities
                    </div>

                    <h1 className="hero-name">
                        <span className="gradient-text">B Vishwanath</span>
                        <br />
                        Reddy
                    </h1>

                    <div className="hero-title">
                        <span className="typing-text">{displayed}</span>
                        <span style={{ color: 'var(--primary)', animation: 'blink 1s step-end infinite' }}>|</span>
                    </div>

                    <p className="hero-desc">
                        Full Stack Developer with <strong>3 years</strong> of experience building enterprise
                        web applications in the fintech and KYC compliance domain, primarily in Angular 19,
                        with production work in React 19 and full-stack apps on Node.js, Express &amp; MongoDB.
                    </p>

                    <div className="hero-actions">
                        <button
                            id="hero-contact-btn"
                            className="btn btn-primary"
                            onClick={() => scrollTo('contact')}
                        >
                            <Mail size={18} /> Get In Touch
                        </button>
                        <button
                            id="hero-projects-btn"
                            className="btn btn-outline"
                            onClick={() => scrollTo('projects')}
                        >
                            <Rocket size={18} /> View Projects
                        </button>
                        <a
                            id="hero-github-btn"
                            className="btn btn-outline"
                            href="https://github.com/vishwanathreddu"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Github size={18} /> GitHub
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">3</span>
                            <span className="stat-label">Years Experience</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">3</span>
                            <span className="stat-label">Key Projects</span>
                        </div>
                        {/* <div className="stat-item">
                            <span className="stat-number">8.78</span>
                            <span className="stat-label">GPA / 10</span>
                        </div> */}
                        <div className="stat-item">
                            <span className="stat-number">10+</span>
                            <span className="stat-label">Technologies</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <span>scroll</span>
                <div className="scroll-line" />
            </div>

            <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
        </section>
    );
}
