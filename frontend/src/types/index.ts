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

export interface EnergyScenario {
  id: number;
  scenario_text: string;
  option_a: string;
  option_b: string;
  points_reward: number;
}

export interface ScenarioSubmitResult {
  isCorrect: boolean;
  correctOption: string;
  feedback: string;
  rewardPoints: number;
  leveledUp?: boolean;
  newLevel?: number;
}

export interface Quiz {
  id: number;
  title: string;
  description: string;
  points_reward: number;
}

export interface QuizQuestion {
  id: number;
  quiz_id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c?: string;
  option_d?: string;
  correct_option: string;
  feedback?: string;
}

export interface Prediction {
  id: number;
  target_date: string;
  predicted_trend: 'less' | 'more' | 'same';
  actual_trend?: string;
  is_accurate?: boolean;
  points_earned: number;
}

export interface StreakBooster {
  id: number;
  target_date: string;
  is_accepted: boolean;
  is_fulfilled: boolean;
  points_reward: number;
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
  scenarioStats?: {
    total: number;
    completed: number;
    percentage: number;
  };
}

export interface ScoringResult {
  score: number;
  percentageChange: string;
  streakBonus: number;
  achievements: Array<{ name: string; description: string }>;
  totalRewards: number;
}
