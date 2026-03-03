import React, { useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const LANDING_PAGE_KEY = 'landingPageLastShown';
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

const LandingPage: React.FC = () => {
    const { isAuthenticated } = useAuth();

    // Determine if an authenticated user should skip to dashboard.
    // Computed synchronously so the value is stable on first render.
    const lastShown = localStorage.getItem(LANDING_PAGE_KEY);
    const now = Date.now();
    const shouldRedirect =
        isAuthenticated &&
        !!lastShown &&
        now - parseInt(lastShown, 10) < TWENTY_FOUR_HOURS_MS;

    // ✅ Hook is always called unconditionally — React Rules of Hooks.
    // Stamp the timestamp only when we are actually rendering the landing page.
    useEffect(() => {
        if (!shouldRedirect) {
            localStorage.setItem(LANDING_PAGE_KEY, Date.now().toString());
        }
    }, [shouldRedirect]);

    // Redirect authenticated users who saw the page within the last 24 h
    if (shouldRedirect) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="landing-page">
            <Navbar />

            {/* ── Energy Particle Background ── */}
            <div className="landing-particles">

                {/* Floating lightning bolts */}
                {[
                    { left: '4%', bottom: '-4%', size: 24, delay: '0s', dur: '8s' },
                    { left: '14%', bottom: '-4%', size: 16, delay: '2s', dur: '10s' },
                    { left: '25%', bottom: '-4%', size: 30, delay: '1s', dur: '7s' },
                    { left: '37%', bottom: '-4%', size: 18, delay: '3.5s', dur: '9s' },
                    { left: '50%', bottom: '-4%', size: 26, delay: '0.5s', dur: '6.5s' },
                    { left: '62%', bottom: '-4%', size: 14, delay: '4s', dur: '11s' },
                    { left: '73%', bottom: '-4%', size: 32, delay: '1.8s', dur: '7.5s' },
                    { left: '82%', bottom: '-4%', size: 20, delay: '5s', dur: '9.5s' },
                    { left: '90%', bottom: '-4%', size: 22, delay: '2.5s', dur: '8.5s' },
                    { left: '96%', bottom: '-4%', size: 16, delay: '0.2s', dur: '6s' },
                ].map((b, i) => (
                    <div key={i} className="lp-bolt" style={{
                        left: b.left, bottom: b.bottom,
                        animationDelay: b.delay, animationDuration: b.dur
                    }}>
                        <svg width={b.size} height={b.size} viewBox="0 0 24 24">
                            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                        </svg>
                    </div>
                ))}

                {/* Pulsing energy rings */}
                {[
                    { left: '10%', top: '25%', size: 70, delay: '0s', dur: '5s' },
                    { left: '60%', top: '15%', size: 90, delay: '2s', dur: '6s' },
                    { left: '80%', top: '60%', size: 55, delay: '1s', dur: '4.5s' },
                    { left: '30%', top: '70%', size: 80, delay: '3.5s', dur: '5.5s' },
                ].map((r, i) => (
                    <div key={i} className="lp-ring" style={{
                        left: r.left, top: r.top,
                        width: r.size, height: r.size,
                        marginLeft: -r.size / 2, marginTop: -r.size / 2,
                        animationDelay: r.delay, animationDuration: r.dur
                    }} />
                ))}

                {/* Drifting orbs */}
                {[
                    { left: '2%', top: '10%', size: 220, dur: '7s', delay: '0s', color: 'rgba(16,185,129,0.07)' },
                    { left: '70%', top: '5%', size: 280, dur: '9s', delay: '1s', color: 'rgba(16,185,129,0.05)' },
                    { left: '40%', top: '50%', size: 180, dur: '11s', delay: '2s', color: 'rgba(59,130,246,0.06)' },
                    { left: '80%', top: '70%', size: 150, dur: '8s', delay: '0.5s', color: 'rgba(16,185,129,0.06)' },
                    { left: '-5%', top: '60%', size: 200, dur: '10s', delay: '3s', color: 'rgba(59,130,246,0.05)' },
                ].map((o, i) => (
                    <div key={i} className="lp-orb" style={{
                        left: o.left, top: o.top,
                        width: o.size, height: o.size,
                        background: `radial-gradient(circle at 35% 35%, ${o.color}, transparent 70%)`,
                        animationDuration: o.dur, animationDelay: o.delay
                    }} />
                ))}

            </div>
            {/* ── /Energy Particle Background ── */}

            <main className="hero-section">
                <div className="hero-badge">
                    Save energy, save the planet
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
                        <h3>Track &amp; Analyze</h3>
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
            <Footer />
        </div>
    );
};

export default LandingPage;
