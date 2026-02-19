import React from 'react';
import { Streak } from '../types';

interface StreakTrackerProps {
  streak: Streak;
}

const StreakTracker: React.FC<StreakTrackerProps> = ({ streak }) => {
  const getStreakEmoji = (days: number): string => {
    if (days >= 30) return '🔥🔥🔥';
    if (days >= 14) return '🔥🔥';
    if (days >= 7) return '🔥';
    if (days >= 3) return '✨';
    return '⭐';
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">🔥 Streak</h3>
      </div>
      <div className="card-body">
        <div className="stat-value">
          {getStreakEmoji(streak.current_streak)} {streak.current_streak}
        </div>
        <div className="stat-label">Day Streak</div>
        
        <div style={{ marginTop: '16px', padding: '12px', background: 'var(--background)', borderRadius: '8px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            🏅 Longest Streak: <strong>{streak.longest_streak} days</strong>
          </p>
        </div>

        {streak.current_streak >= 7 && (
          <div className="alert alert-success" style={{ marginTop: '12px', padding: '8px', fontSize: '12px' }}>
            Amazing! Keep the momentum going! 🎉
          </div>
        )}
      </div>
    </div>
  );
};

export default StreakTracker;
