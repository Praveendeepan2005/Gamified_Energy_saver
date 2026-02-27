import React from 'react';
import { Streak } from '../types';

interface StreakTrackerProps {
  streak: Streak;
}

const StreakTracker: React.FC<StreakTrackerProps> = ({ streak }) => {
  const getStreakIcon = (days: number) => {
    return (
      <svg className="streak-icon-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.5-7 3 3 3 6 3 6s-2 2-1.5 4c0-2.5 2-4.5 2.5-6.5 1 2 1 6 1 6s0 3-1.5 5.5l-2 2z" />
      </svg>
    );
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">🔥 Streak</h3>
      </div>
      <div className="card-body">
        <div className="stat-value" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--danger)', display: 'flex' }}>
            {streak.current_streak >= 7 && '✨'}
            {streak.current_streak >= 14 && '⭐'}
            {streak.current_streak >= 30 && '🌟'}
          </span>
          {streak.current_streak}
        </div>
        <div className="stat-label">Day Streak</div>

        <div style={{ marginTop: '16px', padding: '12px', background: 'var(--background)', borderRadius: '8px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            🏅 Longest Streak: <strong>{streak.longest_streak} days</strong>
          </p>
        </div>

        {streak.current_streak >= 7 && (
          <div className="alert alert-success" style={{ marginTop: '12px', padding: '12px', fontSize: '12px' }}>
            🎉 Amazing! Keep the momentum going!
          </div>
        )}
      </div>
    </div>
  );
};

export default StreakTracker;
