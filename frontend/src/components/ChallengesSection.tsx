import React, { useState, useEffect } from 'react';
import { challengeService } from '../services';
import { Challenge } from '../types';

const ChallengesSection: React.FC = () => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChallenges = async () => {
      try {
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
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">🎯 Active Challenges</h3>
      </div>
      <div className="card-body">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : challenges.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            No active challenges at the moment. Check back soon!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {challenges.map((challenge) => (
              <div
                key={challenge.id}
                style={{
                  padding: '16px',
                  background: 'var(--background)',
                  borderRadius: '8px',
                  border: '2px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                  <h4 style={{ color: 'var(--primary-green)', margin: 0 }}>
                    {challenge.title}
                  </h4>
                  <span className="badge badge-warning">
                    {getDaysRemaining(challenge.end_date)}d left
                  </span>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  {challenge.description}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Target: </span>
                    <strong style={{ color: 'var(--primary-green)' }}>
                      {challenge.category === 'rank'
                        ? `Top ${challenge.target_units}`
                        : challenge.category === 'percentage'
                          ? `${challenge.target_units}% red.`
                          : challenge.category === 'threshold'
                            ? `≤ ${challenge.target_units} kWh`
                            : challenge.category === 'streak'
                              ? `${challenge.target_units} d.`
                              : challenge.category === 'improvement'
                                ? 'Less usage'
                                : `${challenge.target_units} units`
                      }
                    </strong>
                  </div>
                  <div>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Reward: </span>
                    <strong style={{ color: 'var(--warning)' }}>
                      +{challenge.reward_points} pts
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChallengesSection;
