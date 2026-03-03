import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './InfoPages.css';

const sections = [
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'Information We Collect',
        body: (
            <>
                <p>We collect the following categories of information when you use Energy Saver:</p>
                <ul>
                    <li><strong>Account data</strong> – family name, email address, and hashed password.</li>
                    <li><strong>Energy data</strong> – electricity (kWh), water (litres), and gas (cubic metres) readings you voluntarily submit.</li>
                    <li><strong>Usage data</strong> – pages visited, features clicked, and session duration (for improving the platform).</li>
                    <li><strong>Device data</strong> – browser type and approximate location (country/region) for analytics purposes only.</li>
                </ul>
                <p style={{ marginTop: 12 }}>We do <strong>not</strong> collect government IDs, financial information, or precise location data.</p>
            </>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: 'How We Use Your Information',
        body: (
            <ul>
                <li>To provide and improve the Energy Saver service.</li>
                <li>To calculate your energy score, streaks, and leaderboard ranking.</li>
                <li>To send important account notifications (e.g., password resets).</li>
                <li>To analyse aggregate usage trends and improve the platform.</li>
                <li>To respond to support enquiries you submit.</li>
            </ul>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
        ),
        title: 'Data Sharing',
        body: (
            <>
                <p>We do <strong>not</strong> sell your personal data. We may share data with:</p>
                <ul>
                    <li><strong>Service providers</strong> – third-party infrastructure providers (e.g., database hosting) under strict data-processing agreements.</li>
                    <li><strong>Authorities</strong> – only when required by law or to protect platform integrity.</li>
                </ul>
                <p style={{ marginTop: 12 }}>Aggregate, anonymised data (e.g., "families saved 12% more energy in March") may be used publicly for environmental reporting.</p>
            </>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
        ),
        title: 'Data Security',
        body: (
            <p>
                Passwords are stored using industry-standard bcrypt hashing. All data in transit is protected via HTTPS/TLS.
                We conduct regular security reviews. No system is 100% secure — if you suspect unauthorised access to your account,
                please contact us immediately at{' '}
                <a href="mailto:security@energysaver.com" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>
                    security@energysaver.com
                </a>
                .
            </p>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        title: 'Your Rights',
        body: (
            <ul>
                <li><strong>Access</strong> – request a copy of the personal data we hold about you.</li>
                <li><strong>Correction</strong> – ask us to fix inaccurate data.</li>
                <li><strong>Deletion</strong> – request deletion of your account and all associated data.</li>
                <li><strong>Portability</strong> – receive your energy data in a machine-readable format.</li>
                <li><strong>Objection</strong> – opt out of analytics data collection at any time.</li>
            </ul>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
        title: 'Policy Updates',
        body: (
            <p>
                We may update this policy from time to time. When significant changes are made, we'll notify registered users by email.
                Continued use of the platform after the effective date constitutes acceptance of the revised policy.
            </p>
        ),
    },
];

const PrivacyPolicyPage: React.FC = () => {
    return (
        <div className="info-page">
            <Navbar />

            <div className="info-hero">
                <div className="info-hero-badge">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Privacy Policy
                </div>
                <h1>Your Privacy Matters</h1>
                <p>We're committed to being transparent about how we collect, use, and protect your information.</p>
            </div>

            <div className="info-content">
                <p className="legal-date">Effective date: 1 March 2026 · Energy Saver Platform</p>

                {sections.map((s, i) => (
                    <div key={i} className="info-section">
                        <div className="info-section-icon">{s.icon}</div>
                        <h2>{s.title}</h2>
                        {s.body}
                    </div>
                ))}

                <div className="info-section" style={{ textAlign: 'center' }}>
                    <h2 style={{ marginBottom: 12 }}>Questions about your privacy?</h2>
                    <p style={{ marginBottom: 24 }}>Contact our team via the <Link to="/contact" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>Contact Us</Link> page or email us at <a href="mailto:privacy@energysaver.com" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>privacy@energysaver.com</a>.</p>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default PrivacyPolicyPage;
