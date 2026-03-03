import React, { useState, useEffect } from 'react';
import { scenarioService } from '../services';
import { EnergyScenario, ScenarioSubmitResult } from '../types';
import './ScenarioCard.css';

interface ScenarioCardProps {
    onScoreUpdate: () => void;
}

const ScenarioCard: React.FC<ScenarioCardProps> = ({ onScoreUpdate }) => {
    const [scenario, setScenario] = useState<EnergyScenario | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState<ScenarioSubmitResult | null>(null);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [showPopup, setShowPopup] = useState(false);

    const fetchNextScenario = async () => {
        try {
            setLoading(true);
            const data = await scenarioService.getNext();
            setScenario(data.scenario);
            setResult(null);
            setSelectedOption(null);
            setShowPopup(false);
        } catch (error) {
            console.error('Error fetching scenario:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNextScenario();
    }, []);

    const handleOptionSelect = (option: string) => {
        if (result || submitting) return;
        setSelectedOption(option);
    };

    const handleSubmit = async () => {
        if (!scenario || !selectedOption || result || submitting) return;

        try {
            setSubmitting(true);
            console.log('Submitting scenario answer:', scenario.id, selectedOption);
            const data = await scenarioService.submitAnswer(scenario.id, selectedOption);
            console.log('Scenario submission response:', data);

            setResult(data);
            setShowPopup(true);

            if (data.isCorrect) {
                onScoreUpdate();
            }

            // Auto-hide popup after 4 seconds
            setTimeout(() => setShowPopup(false), 4000);
        } catch (error) {
            console.error('Error submitting answer:', error);
            alert('Failed to submit answer. Please check your connection.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="card scenario-card">
                <div className="skeleton skeleton-title" style={{ width: '40%' }}></div>
                <div className="skeleton skeleton-text" style={{ height: '80px' }}></div>
                <div className="grid grid-2" style={{ gap: '16px' }}>
                    <div className="skeleton skeleton-rect" style={{ height: '60px' }}></div>
                    <div className="skeleton skeleton-rect" style={{ height: '60px' }}></div>
                </div>
                <div className="skeleton skeleton-rect mt-6" style={{ height: '40px' }}></div>
            </div>
        );
    }

    if (!scenario) {
        return (
            <div className="card scenario-card empty-scenario">
                <div className="scenario-icon-status">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <h3>All caught up!</h3>
                <p>You've completed all available energy decision scenarios for now. Check back later for more.</p>
            </div>
        );
    }

    return (
        <div className="card scenario-card fade-in">
            <div className="scenario-header">
                <div className="scenario-tag">Decision Scenario</div>
                <div className="scenario-reward">+{scenario.points_reward} pts</div>
            </div>

            <div className="scenario-content">
                <h3 className="scenario-title">{scenario.scenario_text}</h3>

                <div className="scenario-options">
                    <button
                        className={`option-btn ${selectedOption === 'A' ? 'selected' : ''} ${result && result.correctOption?.toUpperCase() === 'A' ? 'correct' : ''} ${result && !result.isCorrect && selectedOption === 'A' ? 'incorrect' : ''}`}
                        onClick={() => handleOptionSelect('A')}
                        disabled={!!result || submitting}
                    >
                        <span className="option-letter">A</span>
                        <span className="option-text">{scenario.option_a}</span>
                        {result && result.correctOption?.toUpperCase() === 'A' && <span className="status-icon">✓</span>}
                        {result && !result.isCorrect && selectedOption === 'A' && <span className="status-icon">✗</span>}
                    </button>

                    <button
                        className={`option-btn ${selectedOption === 'B' ? 'selected' : ''} ${result && result.correctOption?.toUpperCase() === 'B' ? 'correct' : ''} ${result && !result.isCorrect && selectedOption === 'B' ? 'incorrect' : ''}`}
                        onClick={() => handleOptionSelect('B')}
                        disabled={!!result || submitting}
                    >
                        <span className="option-letter">B</span>
                        <span className="option-text">{scenario.option_b}</span>
                        {result && result.correctOption?.toUpperCase() === 'B' && <span className="status-icon">✓</span>}
                        {result && !result.isCorrect && selectedOption === 'B' && <span className="status-icon">✗</span>}
                    </button>
                </div>

                {!result ? (
                    <button
                        className="submit-scenario-btn"
                        onClick={handleSubmit}
                        disabled={!selectedOption || submitting}
                    >
                        {submitting ? 'Submitting...' : 'Confirm Decision'}
                    </button>
                ) : (
                    <div className={`scenario-feedback ${result.isCorrect ? 'positive' : 'negative'}`}>
                        <div className="feedback-header">
                            {result.isCorrect ? (
                                <span className="feedback-status">Correct Decision!</span>
                            ) : (
                                <span className="feedback-status">Learning Opportunity</span>
                            )}
                        </div>
                        <p className="feedback-text">{result.feedback}</p>
                        <button className="next-scenario-btn" onClick={fetchNextScenario}>
                            Next Scenario
                        </button>
                    </div>
                )}
            </div>

            {showPopup && result && (
                <div className={`scenario-popup-overlay ${result.isCorrect ? 'popup-success' : 'popup-error'}`}>
                    <div className="popup-content">
                        <div className="popup-icon">
                            {result.isCorrect ? (
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                            ) : (
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="15" y1="9" x2="9" y2="15"></line>
                                    <line x1="9" y1="9" x2="15" y2="15"></line>
                                </svg>
                            )}
                        </div>
                        <h2 className="popup-title">{result.isCorrect ? 'Excellent!' : 'Incorrect'}</h2>
                        <p className="popup-message">
                            {result.leveledUp && (
                                <div className="level-up-badge">✨ Level Up: Reach Level {result.newLevel}! ✨</div>
                            )}
                            {result.isCorrect
                                ? `Excellent work! You've earned ${result.rewardPoints} points for this decision.`
                                : `The most efficient choice was "${result.correctOption?.toUpperCase() === 'A' ? scenario.option_a : scenario.option_b}".`}
                        </p>
                        <button className="popup-close-btn" onClick={() => setShowPopup(false)}>
                            Continue
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ScenarioCard;
