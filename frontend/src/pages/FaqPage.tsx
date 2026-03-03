import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './InfoPages.css';

interface FaqItem {
    question: string;
    answer: string;
}

const faqs: FaqItem[] = [
    {
        question: 'How do I create a family account?',
        answer: 'Click "Start Saving Now" on the home page, fill in your family name, email, and password, then choose the number of members in your household. You can start logging energy right away after signing up.',
    },
    {
        question: 'How do I log my daily energy consumption?',
        answer: 'Go to your Dashboard and click "Log Energy". Enter your electricity (kWh), water (litres), and gas (cubic metres) readings for the day. The platform will calculate your score and update your streak automatically.',
    },
    {
        question: 'How is my energy score calculated?',
        answer: 'Your score is based on how much energy you save compared to your previous logs. Completing challenges and maintaining a daily logging streak also adds bonus points. The leaderboard updates in real time.',
    },
    {
        question: 'What are challenges and how do I complete them?',
        answer: 'Challenges are time-limited goals (e.g., "Reduce electricity usage by 10% this week"). Visit the Challenges page to see active challenges, accept them, and then log energy that meets the target. The system marks them complete automatically.',
    },
    {
        question: 'How does the leaderboard work?',
        answer: 'The leaderboard ranks all registered families by their cumulative energy-saving score. It resets monthly so new families always have a chance to climb to the top.',
    },
    {
        question: 'Can I add or remove family members?',
        answer: 'Yes — go to your Profile page and update the member count in the Family Info section. The member count affects your energy-per-person calculations.',
    },
    {
        question: 'I forgot my password. How do I reset it?',
        answer: 'Click "I already have an account" on the home page, then select "Forgot password" on the login screen. Enter your registered email, and we\'ll send a reset link within a few minutes. Be sure to check your spam folder.',
    },
    {
        question: 'Is my data private and secure?',
        answer: 'Yes. We store only the energy data you voluntarily enter, your email, and your family name. We never sell personal data to third parties. See our Privacy Policy for full details.',
    },
    {
        question: 'Why is the landing page shown again after I log in?',
        answer: 'The landing page is shown once every 24 hours so you can always access links, information, and onboarding guidance. After the first view each day, you\'ll be taken directly to your Dashboard.',
    },
    {
        question: 'How can I contact support?',
        answer: 'Email us at support@energysaver.com or use the Contact Us page. Our team responds within 24 hours on weekdays.',
    },
];

const FaqPage: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

    return (
        <div className="info-page">
            <Navbar />

            <div className="info-hero">
                <div className="info-hero-badge">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    FAQ
                </div>
                <h1>Frequently Asked Questions</h1>
                <p>Quick answers to the questions we get asked most often.</p>
            </div>

            <div className="info-content">
                <div className="info-section">
                    <h2 style={{ marginBottom: 24 }}>Common Questions</h2>
                    {faqs.map((faq, i) => (
                        <div key={i} className="faq-item">
                            <button
                                id={`faq-btn-${i}`}
                                className={`faq-question${openIndex === i ? ' open' : ''}`}
                                onClick={() => toggle(i)}
                                aria-expanded={openIndex === i}
                            >
                                {faq.question}
                                <svg
                                    className={`faq-chevron${openIndex === i ? ' open' : ''}`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <div className={`faq-answer${openIndex === i ? ' open' : ''}`}>
                                {faq.answer}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="info-section" style={{ textAlign: 'center' }}>
                    <h2 style={{ marginBottom: 12 }}>Didn't find what you were looking for?</h2>
                    <p style={{ marginBottom: 24 }}>
                        Reach out to our support team — we're happy to help.
                    </p>
                    <a
                        href="mailto:support@energysaver.com"
                        className="contact-submit-btn"
                        style={{ textDecoration: 'none', display: 'inline-flex', margin: '0 auto' }}
                    >
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email Support
                    </a>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default FaqPage;
