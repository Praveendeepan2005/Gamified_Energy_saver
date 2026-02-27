import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const LandingPage: React.FC = () => {
    const { isAuthenticated } = useAuth();

    // If already authenticated, redirect to dashboard or just let them see the landing page?
    // Let's let them see the landing page, but the buttons will adapt.
    // Or just redirect them since usually logged-in users want the dashboard.
    // We will redirect them for a smoother experience.
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="landing-page">
            <Navbar />

            <main className="hero-section">
                <div className="hero-badge">
                    🌿 Save energy, save the planet
                </div>

                <h1 className="hero-title">
                    Gamify Your <br />
                    <span>Energy Savings</span>
                </h1>

                <p className="hero-subtitle">
                    Turn your family's daily energy conservation into an exciting game. Track your usage,
                    compete on the leaderboard, complete challenges, and earn amazing rewards!
                </p>

                <div className="hero-actions">
                    <Link to="/register" className="btn-large btn-primary-large">
                        Start Saving Now
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </Link>
                    <Link to="/login" className="btn-large btn-outline-large">
                        I already have an account
                    </Link>
                </div>

                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3>Track & Analyze</h3>
                        <p>Keep a daily log of your energy consumption and visualize your family's progress with beautiful charts.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>
                        <h3>Complete Challenges</h3>
                        <p>Take on daily and weekly energy-saving challenges to earn extra points, level up, and unlock achievements.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <h3>Compete Together</h3>
                        <p>Join the community leaderboard to see how your family's conservation efforts stack up against others.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LandingPage;
