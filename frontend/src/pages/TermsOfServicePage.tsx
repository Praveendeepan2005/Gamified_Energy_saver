import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './InfoPages.css';

const sections = [
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Acceptance of Terms',
        body: (
            <p>
                By registering for or using the Energy Saver platform ("Service"), you agree to be bound by these Terms of Service
                ("Terms"). If you do not agree, please do not use the Service. These Terms apply to all registered users and visitors.
            </p>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        title: 'Account Eligibility',
        body: (
            <ul>
                <li>You must be at least 13 years old to use the Service.</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                <li>You agree to provide accurate, current, and complete information during registration.</li>
                <li>You may not create more than one account per household unless explicitly permitted.</li>
            </ul>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        title: 'Permitted Use',
        body: (
            <>
                <p>You may use Energy Saver for lawful, personal, non-commercial energy tracking. You agree <strong>not</strong> to:</p>
                <ul>
                    <li>Submit false energy data to artificially inflate your score or ranking.</li>
                    <li>Attempt to access other users' accounts or data.</li>
                    <li>Use automated bots or scrapers against the platform.</li>
                    <li>Interfere with the platform's security or performance.</li>
                    <li>Reproduce or redistribute the Service without written permission.</li>
                </ul>
            </>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        ),
        title: 'Points, Scores & Rewards',
        body: (
            <p>
                Points, streaks, and leaderboard rankings are for engagement and motivational purposes only and carry no monetary value.
                Energy Saver reserves the right to adjust scoring rules, reset leaderboards, or modify challenge criteria at any time.
                Abuse of the scoring system (e.g., submitting fraudulent readings) will result in account suspension.
            </p>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        title: 'Intellectual Property',
        body: (
            <p>
                All content, trademarks, logos, software, and design elements of the Energy Saver platform are the property of
                Energy Saver and protected by applicable intellectual property laws. You may not copy, modify, or distribute any
                part of the Service without prior written consent.
            </p>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
        ),
        title: 'Disclaimers & Limitation of Liability',
        body: (
            <p>
                The Service is provided "as is" without warranties of any kind. Energy Saver does not guarantee the accuracy of
                energy-saving calculations or leaderboard results. To the fullest extent permitted by law, Energy Saver shall not
                be liable for any indirect, incidental, or consequential damages arising from your use of the Service.
            </p>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Account Termination',
        body: (
            <p>
                You may delete your account at any time from the Profile page. Energy Saver reserves the right to suspend or
                terminate accounts that violate these Terms, without prior notice. Upon termination, your data will be deleted
                in accordance with our <Link to="/privacy" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>Privacy Policy</Link>.
            </p>
        ),
    },
    {
        icon: (
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
        title: 'Changes to These Terms',
        body: (
            <p>
                We may revise these Terms at any time. Significant changes will be communicated by email or an in-app notification.
                Continued use of the Service after the effective date constitutes acceptance of the updated Terms.
            </p>
        ),
    },
];

const TermsOfServicePage: React.FC = () => {
    return (
        <div className="info-page">
            <Navbar />

            <div className="info-hero">
                <div className="info-hero-badge">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Terms of Service
                </div>
                <h1>Terms of Service</h1>
                <p>Please read these terms carefully before using the Energy Saver platform.</p>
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
                    <h2 style={{ marginBottom: 12 }}>Have questions about these terms?</h2>
                    <p style={{ marginBottom: 24 }}>
                        Contact us via the{' '}
                        <Link to="/contact" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>Contact Us</Link>{' '}
                        page or email{' '}
                        <a href="mailto:legal@energysaver.com" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>legal@energysaver.com</a>.
                    </p>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default TermsOfServicePage;
