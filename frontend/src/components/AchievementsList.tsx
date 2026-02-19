import React from 'react';
import { Achievement } from '../types';

interface AchievementsListProps {
  achievements: Achievement[];
}

const AchievementsList: React.FC<AchievementsListProps> = ({ achievements }) => {
  const getBadgeEmoji = (badgeName: string): string => {
    if (badgeName.includes('Streak')) return '🔥';
    if (badgeName.includes('Challenge')) return '🎯';
    if (badgeName.includes('Level')) return '⬆️';
    if (badgeName.includes('First')) return '🌱';
    if (badgeName.includes('Champion')) return '🏆';
    return '🏅';
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">🏅 Recent Achievements</h3>
      </div>
      <div className="card-body">
        {achievements.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
            <p>Start logging energy to earn achievements! 🌟</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', overflowY: 'auto' }}>
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="fade-in"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  background: 'var(--background)',
                  borderRadius: '8px',
                  border: '2px solid var(--primary-green)',
                }}
              >
                <div style={{ fontSize: '32px' }}>
                  {getBadgeEmoji(achievement.badge_name)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: 'var(--primary-green)' }}>
                    {achievement.badge_name}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {achievement.badge_description}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    {new Date(achievement.earned_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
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

export default AchievementsList;
