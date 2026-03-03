import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './InfoPages.css';

interface TopicProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    link: string;
}

const Topic: React.FC<TopicProps> = ({ icon, title, description, link }) => (
    <Link to={link} className="contact-info-card" style={{ textDecoration: 'none', display: 'block' }}>
        <div className="ci-icon">{icon}</div>
        <h4>{title}</h4>
        <p>{description}</p>
    </Link>
);

const HelpCenterPage: React.FC = () => {
    const topics: TopicProps[] = [
        {
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: 'Getting Started',
            description: 'Set up your family account, add members, and start tracking energy usage.',
            link: '/help/getting-started',
        },
        {
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
            title: 'Energy Logging',
            description: 'Learn how to log daily energy consumption and read your usage charts.',
            link: '/help/energy-logging',
        },
        {
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            ),
            title: 'Challenges',
            description: 'How to join challenges, earn points, and unlock achievements.',
            link: '/challenges',
        },
        {
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            title: 'Leaderboard & Competitions',
            description: 'Understand how rankings work and how to compete with other families.',
            link: '/leaderboard',
        },
        {
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            ),
            title: 'Account & Profile',
            description: 'Manage your family profile, change your password, and update settings.',
            link: '/profile',
        },
        {
            icon: (
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            title: 'Troubleshooting',
            description: "Can't log in? Data not showing? Find fixes for common issues here.",
            link: '/faq',
        },
    ];

    return (
        <div className="info-page">
            <Navbar />

            <div className="info-hero">
                <div className="info-hero-badge">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Help Center
                </div>
                <h1>How can we help you?</h1>
                <p>Browse through our help topics or contact us directly. We're here to keep your energy-saving journey running smoothly.</p>
            </div>

            <div className="info-content">
                <div className="info-section" style={{ background: 'white' }}>
                    <h2 style={{ marginBottom: 24 }}>Browse Help Topics</h2>
                    <div className="contact-info-grid">
                        {topics.map((t) => (
                            <Topic key={t.title} {...t} />
                        ))}
                    </div>
                </div>

                <div className="info-section">
                    <div className="info-section-icon">
                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h2>Still need help?</h2>
                    <p>
                        Our support team is available Monday–Friday, 9 am–6 pm. Reach us at{' '}
                        <a href="mailto:support@energysaver.com" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>
                            support@energysaver.com
                        </a>{' '}
                        or use our{' '}
                        <Link to="/contact" style={{ color: 'var(--primary-green)', fontWeight: 600 }}>
                            Contact Us
                        </Link>{' '}
                        form and we'll typically respond within 24 hours.
                    </p>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default HelpCenterPage;
