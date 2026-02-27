import React from 'react';

interface EnergyScoreCardProps {
  score: number;
  level: number;
  position: number | string;
  todayScore?: number;
}

const EnergyScoreCard: React.FC<EnergyScoreCardProps> = ({ score, level, position, todayScore }) => {
  const getLevelName = (level: number): string => {
    const levels: { [key: number]: string } = {
      1: 'Beginner',
      2: 'Learner',
      3: 'Eco-Aware',
      4: 'Energy Saver',
      5: 'Green Hero',
      6: 'Eco Warrior',
      7: 'Planet Protector',
      8: 'Sustainability Expert',
      9: 'Climate Champion',
      10: 'Earth Guardian',
    };
    return levels[level] || 'Beginner';
  };

  const getNextLevelThreshold = (currentLevel: number): number => {
    const thresholds: { [key: number]: number } = {
      1: 30, 2: 80, 3: 150, 4: 250, 5: 350, 6: 450, 7: 600, 8: 800, 9: 1000, 10: 99999
    };
    return thresholds[currentLevel] || 30;
  };

  const nextThreshold = getNextLevelThreshold(level);
  const progress = level < 10 ? Math.min((score / nextThreshold) * 100, 100) : 100;

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <svg className="card-icon-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Energy Score
        </h3>
        <span className="badge badge-success">Level {level}</span>
      </div>
      <div className="card-body">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
          <div className="stat-value">{score.toLocaleString()}</div>
          {todayScore !== undefined && todayScore !== 0 && (
            <div
              className="trend-indicator"
              style={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: todayScore > 0 ? 'var(--primary-green)' : 'var(--danger)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {todayScore > 0 ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="18 15 12 9 6 15"></polyline>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              )}
              {todayScore > 0 ? `+${todayScore}` : todayScore}
              <span style={{ fontSize: '12px', fontWeight: 'normal', color: 'var(--text-secondary)', marginLeft: '4px' }}>today</span>
            </div>
          )}
        </div>
        <div className="stat-label">{getLevelName(level)}</div>

        {level < 10 && (
          <>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
              {nextThreshold - score} points to Level {level + 1}
            </p>
          </>
        )}

        <p style={{ marginTop: '12px', fontSize: '14px' }}>
          🏆 Rank: <strong>{position}</strong>
        </p>
      </div>
    </div>
  );
};

export default EnergyScoreCard;
