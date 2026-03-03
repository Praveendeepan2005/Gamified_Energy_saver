import api from './api';
import { AuthResponse } from '../types';

export const authService = {
  register: async (data: {
    family_name: string;
    email: string;
    password: string;
    members: number;
    agreedToTerms: boolean;
  }): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  resetPassword: async (email: string, newPassword: string) => {
    const response = await api.post('/auth/reset-password', { email, newPassword });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('family');
  },
};

export const energyService = {
  logEnergy: async (date: string, units_consumed: number) => {
    const response = await api.post('/energy/log', { date, units_consumed });
    return response.data;
  },

  getHistory: async (limit = 30) => {
    const response = await api.get(`/energy/history?limit=${limit}`);
    return response.data;
  },

  getWeeklyStats: async () => {
    const response = await api.get('/energy/weekly-stats');
    return response.data;
  },
};

export const dashboardService = {
  getSummary: async () => {
    const response = await api.get('/dashboard/summary');
    return response.data;
  },

  getLeaderboard: async (limit = 10, timeframe = 'overall') => {
    const response = await api.get(`/dashboard/leaderboard?limit=${limit}&timeframe=${timeframe}`);
    return response.data;
  },

  getStreak: async () => {
    const response = await api.get('/dashboard/streak');
    return response.data;
  },

  getAchievements: async () => {
    const response = await api.get('/dashboard/achievements');
    return response.data;
  },
};

export const challengeService = {
  getActive: async () => {
    const response = await api.get('/challenges/active');
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/challenges/all');
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/challenges/create', data);
    return response.data;
  },

  getHeatmap: async (days: number = 90) => {
    const response = await api.get(`/challenges/heatmap?days=${days}`);
    return response.data;
  },
};

export const competitionService = {
  getActive: async () => {
    const response = await api.get('/competitions/active');
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/competitions/create', data);
    return response.data;
  },

  join: async (competition_id: number) => {
    const response = await api.post('/competitions/join', { competition_id });
    return response.data;
  },

  getLeaderboard: async (competition_id: number) => {
    const response = await api.get(`/competitions/${competition_id}/leaderboard`);
    return response.data;
  },
};

export const profileService = {
  getSummary: async () => {
    const response = await api.get('/profile/summary');
    return response.data;
  },

  changePassword: async (passwordData: any) => {
    const response = await api.post('/profile/change-password', passwordData);
    return response.data;
  },
};

export const scenarioService = {
  getNext: async () => {
    const response = await api.get('/scenarios/next');
    return response.data;
  },

  submitAnswer: async (scenarioId: number, answer: string) => {
    const response = await api.post('/scenarios/submit', { scenarioId, answer });
    return response.data;
  },
};

export const activityService = {
  getQuizzes: async () => {
    const response = await api.get('/activities/quizzes');
    return response.data;
  },

  getQuizQuestions: async (quizId: number) => {
    const response = await api.get(`/activities/quizzes/${quizId}/questions`);
    return response.data;
  },

  submitQuiz: async (data: { quizId: number; score: number; answers: any }) => {
    const response = await api.post('/activities/quizzes/submit', data);
    return response.data;
  },

  submitPrediction: async (data: { targetDate: string; predictedTrend: string }) => {
    const response = await api.post('/activities/predictions', data);
    return response.data;
  },

  getPredictions: async () => {
    const response = await api.get('/activities/predictions');
    return response.data;
  },

  acceptStreakBooster: async (data: { targetDate: string }) => {
    const response = await api.post('/activities/streak-boosters/accept', data);
    return response.data;
  },
};
