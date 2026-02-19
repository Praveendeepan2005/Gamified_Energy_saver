import React from 'react';

interface EnergyScoreCardProps {
  score: number;
  level: number;
  position: number | string;
}

const EnergyScoreCard: React.FC<EnergyScoreCardProps> = ({ score, level, position }) => {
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
        <h3 className="card-title">⚡ Energy Score</h3>
        <span className="badge badge-success">Level {level}</span>
      </div>
      <div className="card-body">
        <div className="stat-value">{score}</div>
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
