import React, { useState, useEffect } from 'react';
import { activityService } from '../services';
import { StreakBooster } from '../types';
import './Activities.css';

const StreakBoosterModule: React.FC = () => {
    const [booster, setBooster] = useState<StreakBooster | null>(null);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [accepted, setAccepted] = useState(false);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const targetDate = tomorrow.toISOString().split('T')[0];

    useEffect(() => {
        // Check if booster is already accepted
    }, []);

    const handleAccept = async () => {
        try {
            setSubmitting(true);
            await activityService.acceptStreakBooster({ targetDate });
            setAccepted(true);
        } catch (error) {
            console.error('Error accepting booster:', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return null;

    return (
        <div className="card streak-booster-card">
            <div className="card-header">
                <h3 className="card-title">Streak Booster Challenge</h3>
            </div>
            <div className="card-body">
                {accepted ? (
                    <div className="booster-status">
                        <div className="booster-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                        </div>
                        <p>Challenge Accepted! Maintain your streak tomorrow to earn <strong>+100 bonus points</strong>.</p>
                    </div>
                ) : (
                    <>
                        <p className="booster-description">Commit to maintaining your energy log tomorrow to earn a 100-point streak bonus.</p>
                        <div className="booster-actions">
                            <button
                                className="btn btn-primary"
                                onClick={handleAccept}
                                disabled={submitting}
                            >
                                Accept Challenge
                            </button>
                            <button
                                className="btn btn-outline"
                                disabled={submitting}
                            >
                                Skip Today
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default StreakBoosterModule;
