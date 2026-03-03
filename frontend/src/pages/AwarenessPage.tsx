import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services';
import { DashboardSummary } from '../types';
import ScenarioCard from '../components/ScenarioCard';
import QuizModule from '../components/QuizModule';
import PredictionModule from '../components/PredictionModule';
import StreakBoosterModule from '../components/StreakBoosterModule';
import ApplianceMatchingModule from '../components/ApplianceMatchingModule';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Dashboard.css';
import '../components/Activities.css';

const AwarenessPage: React.FC = () => {
    const { family } = useAuth();
    const [summary, setSummary] = useState<DashboardSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'scenarios' | 'quizzes' | 'prediction' | 'matching'>('scenarios');

    const fetchDashboard = async (isInitial = false) => {
        try {
            if (isInitial) setLoading(true);
            const data = await dashboardService.getSummary();
            setSummary(data);
        } catch (error) {
            console.error('Error fetching dashboard:', error);
        } finally {
            if (isInitial) setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard(true);
    }, []);

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="dashboard-container">
                    <div className="container">
                        <div className="skeleton-title skeleton mb-8" style={{ height: '40px', width: '350px' }}></div>
                        <div className="tabs-container mb-8">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="skeleton" style={{ height: '40px', width: '150px', borderRadius: '8px', marginRight: '16px' }}></div>
                            ))}
                        </div>
                        <div className="grid grid-2-1" style={{ gap: '32px' }}>
                            <div className="card skeleton-rect skeleton" style={{ height: '500px' }}></div>
                            <div className="card skeleton-rect skeleton" style={{ height: '300px' }}></div>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <div className="container">
                    <div className="dashboard-header fade-in">
                        <h1>
                            <svg className="welcome-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                            </svg>
                            Energy Awareness Activities
                        </h1>
                        <p>Engage in learning modules and behavioral challenges to save more energy and earn points.</p>
                    </div>

                    <div className="tabs-container fade-in">
                        <button
                            className={`tab-btn ${activeTab === 'scenarios' ? 'active' : ''}`}
                            onClick={() => setActiveTab('scenarios')}
                        >
                            Energy Decision Scenarios
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'quizzes' ? 'active' : ''}`}
                            onClick={() => setActiveTab('quizzes')}
                        >
                            Learning Modules (Quiz)
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'prediction' ? 'active' : ''}`}
                            onClick={() => setActiveTab('prediction')}
                        >
                            Behavioral Predictions
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'matching' ? 'active' : ''}`}
                            onClick={() => setActiveTab('matching')}
                        >
                            Appliance Matching
                        </button>
                    </div>

                    <div className="grid grid-2-1 fade-in" style={{ alignItems: 'flex-start', gap: '32px' }}>
                        <div className="main-activity-content">
                            {activeTab === 'scenarios' && <ScenarioCard onScoreUpdate={() => fetchDashboard(false)} />}
                            {activeTab === 'quizzes' && <QuizModule onScoreUpdate={() => fetchDashboard(false)} />}
                            {activeTab === 'prediction' && (
                                <div className="prediction-combined">
                                    <PredictionModule />
                                    <div style={{ marginTop: '32px' }}>
                                        <StreakBoosterModule />
                                    </div>
                                </div>
                            )}
                            {activeTab === 'matching' && <ApplianceMatchingModule />}
                        </div>

                        <div className="activity-sidebar">
                            <div className="card sticky-sidebar">
                                <div className="card-header">
                                    <h3 className="card-title">
                                        <svg className="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="18" y1="20" x2="18" y2="10"></line>
                                            <line x1="12" y1="20" x2="12" y2="4"></line>
                                            <line x1="6" y1="20" x2="6" y2="14"></line>
                                        </svg>
                                        Your Progress
                                    </h3>
                                </div>
                                <div className="card-body">
                                    <div className="score-summary-mini">
                                        <span className="mini-label">Total Points</span>
                                        <span className="mini-value">{(summary?.family?.total_score ?? family?.total_score) || 0} pts</span>
                                    </div>

                                    <div className="progress-list mt-6">
                                        <div className="progress-item">
                                            <div className="flex-between">
                                                <span className="small-label">Scenarios Mastery</span>
                                                <span className="text-primary small fw-bold">{summary?.scenarioStats?.percentage || 0}%</span>
                                            </div>
                                            <div className="progress-bar-mini">
                                                <div className="progress-fill" style={{ width: `${summary?.scenarioStats?.percentage || 0}%`, background: 'linear-gradient(90deg, var(--primary) 0%, var(--primary-light) 100%)' }}></div>
                                            </div>
                                        </div>

                                        <div className="progress-item mt-5">
                                            <div className="flex-between">
                                                <span className="small-label">Knowledge Level</span>
                                                <span className="text-secondary small">Level {summary?.family?.level || family?.level || 1}</span>
                                            </div>
                                            <div className="progress-bar-mini">
                                                <div className="progress-fill" style={{ width: `${((summary?.family?.level || family?.level || 1) / 10) * 100}%`, background: 'linear-gradient(90deg, #666 0%, #999 100%)' }}></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sidebar-info-box mt-6">
                                        <h5>Educational Impact</h5>
                                        <p className="small text-secondary">
                                            Completing these modules reduces behavioral energy waste by up to 15%. Your participation contributes to sustainable family habits.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default AwarenessPage;
