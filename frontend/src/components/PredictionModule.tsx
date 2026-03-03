import React, { useState, useEffect } from 'react';
import { activityService } from '../services';
import { Prediction } from '../types';
import './Activities.css';

const PredictionModule: React.FC = () => {
    const [prediction, setPrediction] = useState<Prediction | null>(null);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const targetDate = tomorrow.toISOString().split('T')[0];

    useEffect(() => {
        fetchPredictions();
    }, []);

    const fetchPredictions = async () => {
        try {
            setLoading(true);
            const predictions = await activityService.getPredictions();
            const current = predictions.find((p: Prediction) => p.target_date === targetDate);
            setPrediction(current);
        } catch (error) {
            console.error('Error fetching predictions:', error);
        } finally {
            setLoading(false);
        }
    };

    const submitPreference = async (trend: 'less' | 'more' | 'same') => {
        try {
            setSubmitting(true);
            await activityService.submitPrediction({
                targetDate,
                predictedTrend: trend
            });
            setMessage(`Trend prediction for ${targetDate} recorded.`);
            fetchPredictions();
        } catch (error) {
            console.error('Error saving prediction:', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return null;

    return (
        <div className="card activity-card">
            <div className="card-header">
                <h3 className="card-title">
                    <svg className="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                        <polyline points="16 7 22 7 22 13"></polyline>
                    </svg>
                    Behavioral Trend Forecasting
                </h3>
            </div>
            <div className="card-body">
                {prediction ? (
                    <div className="prediction-state success">
                        <div className="prediction-icon">
                            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <p className="prediction-text">
                            Prediction for <strong>{targetDate}</strong>: <br />
                            <span className={`trend-label ${prediction.predicted_trend}`}>
                                {prediction.predicted_trend.toUpperCase()} UNITS
                            </span>
                        </p>
                        <p className="subtext small mt-3">Accuracy will be verified during tomorrow's energy log.</p>
                    </div>
                ) : (
                    <>
                        <p className="prediction-intro">Based on your planned activities for tomorrow, how do you expect your energy consumption to trend compared to today?</p>
                        <div className="trend-options-grid">
                            <button
                                className="trend-box less"
                                onClick={() => submitPreference('less')}
                                disabled={submitting}
                            >
                                <div className="trend-icon">↓</div>
                                <div className="trend-name">Lower</div>
                                <div className="trend-desc">Saving Focus</div>
                            </button>

                            <button
                                className="trend-box same"
                                onClick={() => submitPreference('same')}
                                disabled={submitting}
                            >
                                <div className="trend-icon">~</div>
                                <div className="trend-name">Stable</div>
                                <div className="trend-desc">Consistent</div>
                            </button>

                            <button
                                className="trend-box more"
                                onClick={() => submitPreference('more')}
                                disabled={submitting}
                            >
                                <div className="trend-icon">↑</div>
                                <div className="trend-name">Higher</div>
                                <div className="trend-desc">Planned Usage</div>
                            </button>
                        </div>
                        {message && <div className="alert alert-info mt-3">{message}</div>}
                    </>
                )}

                <div className="data-note mt-4">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    Predictions help the system optimize behavioral recommendations for your household.
                </div>
            </div>
        </div>
    );
};

export default PredictionModule;
