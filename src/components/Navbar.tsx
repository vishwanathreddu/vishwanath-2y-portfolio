import { useState, useEffect } from 'react';

const navItems = [
    { label: 'About', href: 'about' },
    { label: 'Skills', href: 'skills' },
    { label: 'Experience', href: 'experience' },
    { label: 'Projects', href: 'projects' },
    { label: 'Education', href: 'education' },
    { label: 'Contact', href: 'contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
    };

    return (
        <>
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <div className="navbar-inner">
                        <a className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer' }}>
                            &lt;VR /&gt;
                        </a>
                        <ul className="nav-links">
                            {navItems.map(item => (
                                <li key={item.href}>
                                    <a onClick={() => scrollTo(item.href)}>{item.label}</a>
                                </li>
                            ))}
                            <li>
                                <a
                                    className="nav-cta"
                                    href="https://github.com/vishwanathreddu"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    GitHub
                                </a>
                            </li>
                        </ul>
                        <button
                            className={`hamburger ${menuOpen ? 'open' : ''}`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                            id="hamburger-btn"
                        >
                            <span /><span /><span />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile menu */}
            <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                {navItems.map(item => (
                    <a key={item.href} onClick={() => scrollTo(item.href)}>
                        {item.label}
                    </a>
                ))}
                <a
                    href="https://github.com/vishwanathreddu"
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--primary-light)' }}
                    onClick={() => setMenuOpen(false)}
                >
                    GitHub ↗
                </a>
            </div>
        </>
    );
}
