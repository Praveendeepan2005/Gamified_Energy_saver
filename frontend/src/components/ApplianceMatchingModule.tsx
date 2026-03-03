import React, { useState } from 'react';
import './Activities.css';

const ApplianceMatchingModule: React.FC = () => {
    const appliances = [
        { name: 'AC (1.5 Ton)', level: 'High' },
        { name: 'Incandescent Bulb (60W)', level: 'Moderate' },
        { name: 'LED Bulb (9W)', level: 'Very Low' },
        { name: 'Refrigerator (300L)', level: 'Constant Moderate' },
        { name: 'Electric Kettle (1500W)', level: 'High' },
    ];

    const [matches, setMatches] = useState<Record<string, string>>({});
    const [result, setResult] = useState<number | null>(null);

    const handleMatch = (appliance: string, level: string) => {
        setMatches({ ...matches, [appliance]: level });
    };

    const submitMatches = () => {
        let correct = 0;
        appliances.forEach(app => {
            if (matches[app.name] === app.level) {
                correct++;
            }
        });
        setResult(correct);
    };

    if (result !== null) {
        return (
            <div className="card activity-card">
                <div className="card-header">
                    <h3 className="card-title">Matching Module Result</h3>
                </div>
                <div className="card-body text-center">
                    <div className="score-display">
                        <span className="score-value">{result}</span>
                        <span className="score-total">/ {appliances.length}</span>
                    </div>
                    <p className="activity-feedback">
                        {result === appliances.length
                            ? "Excellence in identification! You accurately classified all appliance consumption profiles."
                            : `You correctly identified ${result} out of ${appliances.length}. Understanding power ratings is key to efficiency.`}
                    </p>
                    <div className="flex-center gap-4">
                        <button className="btn btn-primary" onClick={() => setResult(null)}>Retry Calibration</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="card activity-card">
            <div className="card-header">
                <h3 className="card-title">
                    <svg className="card-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                        <line x1="6" y1="6" x2="6" y2="6"></line>
                        <line x1="6" y1="18" x2="6" y2="18"></line>
                    </svg>
                    Consumption Profile Matching
                </h3>
            </div>
            <div className="card-body">
                <p className="instruction-text">Classify the following household appliances based on their estimated operational energy intensity.</p>
                <div className="matching-table mt-4">
                    <div className="matching-header">
                        <span>Appliance Description</span>
                        <span>Energy Intensity Level</span>
                    </div>
                    {appliances.map((app) => (
                        <div key={app.name} className="matching-row">
                            <span className="appliance-name">{app.name}</span>
                            <div className="select-wrapper">
                                <select
                                    className="form-input matching-select"
                                    value={matches[app.name] || ''}
                                    onChange={(e) => handleMatch(app.name, e.target.value)}
                                >
                                    <option value="">Select Level...</option>
                                    <option value="Very Low">Very Low (0-50W)</option>
                                    <option value="Low">Low (50-200W)</option>
                                    <option value="Moderate">Moderate (200-1000W)</option>
                                    <option value="High">High (1000W+)</option>
                                    <option value="Constant Moderate">Constant Baseline</option>
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="btn btn-primary full-width mt-6" onClick={submitMatches}>
                    Submit Evaluation
                </button>
            </div>
        </div>
    );
};

export default ApplianceMatchingModule;
