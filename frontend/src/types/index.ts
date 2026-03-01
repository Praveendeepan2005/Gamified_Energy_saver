export interface Family {
  id: number;
  family_name: string;
  email: string;
  members: number;
  total_score: number;
  level: number;
  created_at?: string;
}

export interface AuthResponse {
  token: string;
  family: Family;
  message: string;
}

export interface EnergyLog {
  id: number;
  family_id: number;
  date: string;
  units_consumed: number;
  calculated_score: number;
  percentage_change: number;
  created_at: string;
}

export interface Streak {
  id: number;
  family_id: number;
  current_streak: number;
  longest_streak: number;
  last_entry_date: string;
}

export interface Achievement {
  id: number;
  family_id: number;
  badge_name: string;
  badge_description: string;
  earned_at: string;
}

export interface Challenge {
  id: number;
  title: string;
  description: string;
  category?: string;
  target_units: number;
  reward_points: number;
  start_date: string;
  end_date: string;
  is_active: number;
  is_completed?: number;
}

export interface Competition {
  id: number;
  competition_name: string;
  description: string;
  start_date: string;
  end_date: string;
  is_active: number;
}

export interface LeaderboardEntry {
  rank: number;
  id: number;
  family_name: string;
  total_score: number;
  level: number;
  members: number;
}

export interface DashboardSummary {
  family: Family & { leaderboard_position: number | string };
  streak: Streak;
  recentAchievements: Achievement[];
  weeklyStats: {
    entries: number;
    total_units: number;
    avg_units: number;
    total_score: number;
  };
  recentLogs: EnergyLog[];
}

export interface ScoringResult {
  score: number;
  percentageChange: string;
  streakBonus: number;
  achievements: Array<{ name: string; description: string }>;
  totalRewards: number;
}
