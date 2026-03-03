import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './InfoPages.css';

type SubmitState = 'idle' | 'loading' | 'success';

const ContactPage: React.FC = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitState, setSubmitState] = useState<SubmitState>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitState('loading');
        // Simulate sending — replace with a real API call when backend is ready
        setTimeout(() => {
            setSubmitState('success');
            setForm({ name: '', email: '', subject: '', message: '' });
        }, 1200);
    };

    return (
        <div className="info-page">
            <Navbar />

            <div className="info-hero">
                <div className="info-hero-badge">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Contact Us
                </div>
                <h1>Get in Touch</h1>
                <p>Have a question, suggestion, or issue? Send us a message and we'll get back to you within 24 hours.</p>
            </div>

            <div className="info-content">
                {/* Contact channels */}
                <div className="info-section">
                    <h2 style={{ marginBottom: 20 }}>Contact Channels</h2>
                    <div className="contact-info-grid">
                        <div className="contact-info-card">
                            <div className="ci-icon">
                                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h4>Email</h4>
                            <p>support@energysaver.com</p>
                        </div>
                        <div className="contact-info-card">
                            <div className="ci-icon">
                                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h4>Response Time</h4>
                            <p>Within 24 hours (weekdays)</p>
                        </div>
                        <div className="contact-info-card">
                            <div className="ci-icon">
                                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                            </div>
                            <h4>Support Hours</h4>
                            <p>Mon – Fri, 9 am – 6 pm</p>
                        </div>
                    </div>
                </div>

                {/* Contact form */}
                <div className="info-section">
                    <div className="info-section-icon">
                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </div>
                    <h2>Send a Message</h2>

                    {submitState === 'success' ? (
                        <div className="success-banner">
                            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                                <div>Message sent successfully!</div>
                                <div style={{ fontSize: 13, fontWeight: 400, marginTop: 4, opacity: 0.85 }}>
                                    We'll reply to your email within 24 hours.
                                </div>
                            </div>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="contact-form-row">
                                <div className="form-group">
                                    <label htmlFor="contact-name">Full Name</label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        placeholder="Your full name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="contact-email">Email Address</label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-subject">Subject</label>
                                <select
                                    id="contact-subject"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a topic…</option>
                                    <option value="account">Account &amp; Login</option>
                                    <option value="energy">Energy Logging</option>
                                    <option value="challenges">Challenges &amp; Points</option>
                                    <option value="leaderboard">Leaderboard</option>
                                    <option value="bug">Report a Bug</option>
                                    <option value="feedback">General Feedback</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-message">Message</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={6}
                                    placeholder="Describe your issue or question in detail…"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                id="contact-submit-btn"
                                type="submit"
                                className="contact-submit-btn"
                                disabled={submitState === 'loading'}
                            >
                                {submitState === 'loading' ? (
                                    <>
                                        <div className="spinner-small" style={{ marginRight: '8px', width: '16px', height: '16px' }}></div>
                                        Sending…
                                    </>
                                ) : (
                                    <>
                                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                        Send Message
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ContactPage;
