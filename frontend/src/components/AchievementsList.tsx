import React from 'react';
import { Achievement } from '../types';
import './AchievementsList.css';

interface AchievementsListProps {
  achievements: Achievement[];
}

/**
 * Returns a relevant SVG icon path based on the badge name.
 * Uses inline SVGs instead of emojis for consistent cross-platform rendering.
 */
const getBadgeContent = (badgeName: string): string => {
  if (badgeName.toLowerCase().includes('streak')) return 'St';
  if (badgeName.toLowerCase().includes('saver')) return 'Sv';
  if (badgeName.toLowerCase().includes('level')) return '↑';
  if (badgeName.toLowerCase().includes('first')) return '1';
  if (badgeName.toLowerCase().includes('month')) return 'M';
  if (badgeName.toLowerCase().includes('week')) return 'W';
  return 'A';
};

const AchievementsList: React.FC<AchievementsListProps> = ({ achievements }) => {
  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  return (
    <div className="achievements-card">

      {/* Header */}
      <div className="achievements-header">
        <h3 className="achievements-title">
          {/* Trophy icon (inline SVG, no emoji) */}
          <svg
            className="achievements-title-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9H4.5a2.5 2.5 0 010-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 000-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0012 0V2z" />
          </svg>
          Recent Achievements
        </h3>
        {achievements.length > 0 && (
          <span className="achievements-count">{achievements.length}</span>
        )}
      </div>

      {/* List or empty state */}
      {achievements.length === 0 ? (
        <div className="achievements-empty">
          <svg
            className="achievements-empty-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
            <path d="M12 8v4m0 4h.01" />
          </svg>
          <p>Log energy daily and complete challenges to earn achievements.</p>
        </div>
      ) : (
        <ul
          className="achievements-list"
          role="list"
          aria-label="Recent achievements"
        >
          {achievements.map((achievement) => (
            <li
              key={achievement.id}
              className="achievement-item"
              role="listitem"
            >
              {/* Badge icon */}
              <div className="achievement-icon" aria-hidden="true">
                {getBadgeContent(achievement.badge_name)}
              </div>

              {/* Text */}
              <div className="achievement-content">
                <p className="achievement-name">{achievement.badge_name}</p>
                {achievement.badge_description && (
                  <p className="achievement-desc">{achievement.badge_description}</p>
                )}
                <p className="achievement-date">
                  {formatDate(achievement.earned_at)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AchievementsList;
