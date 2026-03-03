import React, { useState, useEffect } from 'react';
import { challengeService } from '../services';
import { Challenge } from '../types';
import ChallengeHeatmap from '../components/ChallengeHeatmap';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ChallengesPage.css';

const ChallengesPage: React.FC = () => {
    const [challenges, setChallenges] = useState<Challenge[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChallenges = async () => {
            try {
                setLoading(true);
                const data = await challengeService.getActive();
                setChallenges(data.challenges);
            } catch (error) {
                console.error('Error fetching challenges:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchChallenges();
    }, []);

    const getDaysRemaining = (endDate: string): number => {
        const end = new Date(endDate);
        const now = new Date();
        const diff = end.getTime() - now.getTime();
        return Math.max(0, Math.ceil(diff / (1000 * 3600 * 24)));
    };

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'threshold':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                    </svg>
                );
            case 'improvement':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                );
            case 'percentage':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                );
            case 'streak':
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'rank':
                return 'CMP';
            default:
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                );
        }
    };

    return (
        <>
            <Navbar />
            <div className="challenges-page fade-in">
                <div className="container">
                    <div className="challenges-header">
                        <h1>
                            Active Challenges
                            <svg className="header-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        </h1>
                        <p>Complete these goals to earn extra points and level up faster!</p>
                    </div>

                    <div className="challenges-grid">
                        {loading ? (
                            Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="card skeleton-rect skeleton" style={{ height: '200px', borderRadius: '16px' }}></div>
                            ))
                        ) : challenges.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3>No active challenges</h3>
                                <p>Check back later for new energy-saving missions!</p>
                            </div>
                        ) : (
                            challenges.map((challenge) => (
                                <div key={challenge.id} className={`challenge-card ${challenge.is_completed ? 'completed' : ''}`}>
                                    <div className="challenge-icon">
                                        {challenge.category ? getCategoryIcon(challenge.category) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                            </svg>
                                        )}
                                    </div>
                                    <div className="challenge-content">
                                        <div className="challenge-top">
                                            <h3>{challenge.title}</h3>
                                            {challenge.is_completed ? (
                                                <span className="days-left completed-badge">
                                                    <svg className="timer-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    Completed
                                                </span>
                                            ) : (
                                                <span className="days-left">
                                                    <svg className="timer-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {getDaysRemaining(challenge.end_date)} days left
                                                </span>
                                            )}
                                        </div>
                                        <p className="challenge-desc">{challenge.description}</p>

                                        <div className="challenge-footer">
                                            <div className="challenge-reward">
                                                <span className="reward-label">Reward:</span>
                                                <span className="reward-value">+{challenge.reward_points} pts</span>
                                            </div>
                                            <div className="challenge-target">
                                                <span className="target-label">Target:</span>
                                                <span className="target-value">
                                                    {challenge.category === 'rank'
                                                        ? `Top ${challenge.target_units}`
                                                        : challenge.category === 'percentage'
                                                            ? `${challenge.target_units}% reduction`
                                                            : challenge.category === 'threshold'
                                                                ? `≤ ${challenge.target_units} kWh`
                                                                : challenge.category === 'streak'
                                                                    ? `${challenge.target_units} days`
                                                                    : challenge.category === 'improvement'
                                                                        ? 'Less than yesterday'
                                                                        : `${challenge.target_units} units`
                                                    }
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Activity Heatmap */}
                    <div style={{ marginTop: '40px' }}>
                        <ChallengeHeatmap />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ChallengesPage;
