import { useState } from 'react';
import type { ReactNode } from 'react';
import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react';

const contactLinks: {
    icon: ReactNode;
    label: string;
    value: string;
    href: string;
}[] = [
        {
            icon: <Mail size={20} />,
            label: 'Email',
            value: 'vishwanath.reddy.dev@gmail.com',
            href: 'mailto:vishwanath.reddy.dev@gmail.com',
        },
        {
            icon: <Linkedin size={20} />,
            label: 'LinkedIn',
            value: 'linkedin.com/in/vishwanath-reddy-883675237',
            href: 'https://www.linkedin.com/in/vishwanath-reddy-883675237',
        },
        {
            icon: <Github size={20} />,
            label: 'GitHub',
            value: 'github.com/vishwanathreddu',
            href: 'https://github.com/vishwanathreddu',
        },
        {
            icon: <MapPin size={20} />,
            label: 'Location',
            value: 'India (Open to Remote & Relocation)',
            href: '#',
        },
    ];

export default function Contact() {
    const initialForm = { name: '', email: '', subject: '', message: '' };
    const [form, setForm] = useState(initialForm);
    const [sent, setSent] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Open default mail client with pre-filled data
        const mailto = `mailto:vishwanath.reddy.dev@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
        window.open(mailto, '_blank');
        setForm(initialForm);
        setSent(true);
        setTimeout(() => setSent(false), 4000);
    };

    return (
        <section className="section" id="contact">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Contact Me</h2>
                </div>

                <div className="contact-wrapper">
                    <div className="contact-info">
                        <h3>Let's Work Together</h3>
                        <p>
                            Whether you have a project in mind, a role to discuss, or just want to say hi —
                            my inbox is always open. I'll get back to you as quickly as I can!
                        </p>

                        <div className="contact-links">
                            {contactLinks.map((link) => (
                                <a
                                    key={link.label}
                                    className="contact-link"
                                    href={link.href}
                                    target={link.href.startsWith('http') ? '_blank' : undefined}
                                    rel="noreferrer"
                                    id={`contact-${link.label.toLowerCase()}`}
                                >
                                    <div className="contact-link-icon">{link.icon}</div>
                                    <div className="contact-link-text">
                                        <strong>{link.label}</strong>
                                        <span>{link.value}</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">Your Name</label>
                            <input
                                id="name"
                                name="name"
                                className="form-input"
                                type="text"
                                placeholder="John Doe"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                className="form-input"
                                type="email"
                                placeholder="john@example.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="subject">Subject</label>
                            <input
                                id="subject"
                                name="subject"
                                className="form-input"
                                type="text"
                                placeholder="Project / Job opportunity / etc."
                                value={form.subject}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-input"
                                placeholder="Tell me about your project or opportunity…"
                                value={form.message}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button id="contact-submit" type="submit" className="form-submit">
                            {sent ? '✅ Message sent!' : <><Send size={18} style={{ display: 'inline', marginRight: '6px', marginBottom: '-4px' }} /> Send Message</>}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
