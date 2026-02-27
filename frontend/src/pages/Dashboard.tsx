import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dashboardService, energyService } from '../services';
import { DashboardSummary } from '../types';
import EnergyScoreCard from '../components/EnergyScoreCard';
import EnergyLogForm from '../components/EnergyLogForm';
import WeeklyChart from '../components/WeeklyChart';
import StreakTracker from '../components/StreakTracker';
import Leaderboard from '../components/Leaderboard';
import ChallengesSection from '../components/ChallengesSection';
import AchievementsList from '../components/AchievementsList';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { family } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [motivationalMessage, setMotivationalMessage] = useState('');

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const data = await dashboardService.getSummary();
      setSummary(data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleEnergyLogged = (message: string) => {
    setMotivationalMessage(message);
    fetchDashboard(); // Refresh dashboard data

    // Clear message after 5 seconds
    setTimeout(() => {
      setMotivationalMessage('');
    }, 5000);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </>
    );
  }

  if (!summary) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="alert alert-error">Failed to load dashboard data</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="container">
          <div className="dashboard-header fade-in">
            <h1>Welcome back, {family?.family_name}! 🌿</h1>
            <p>Let's make today count for the planet!</p>
          </div>

          {motivationalMessage && (
            <div className="alert alert-success celebrate">
              {motivationalMessage}
            </div>
          )}

          {/* Top Section: Score, Streak, Level */}
          <div className="grid grid-3 fade-in">
            <EnergyScoreCard
              score={summary.family.total_score}
              level={summary.family.level}
              position={summary.family.leaderboard_position}
              todayScore={summary.recentLogs.find(log => {
                const logDate = new Date(log.date).toISOString().split('T')[0];
                const today = new Date().toISOString().split('T')[0];
                return logDate === today;
              })?.calculated_score}
            />
            <StreakTracker streak={summary.streak} />
            <div className="card stat-card">
              <div className="stat-value">{summary.weeklyStats.entries}</div>
              <div className="stat-label">Logs This Week</div>
            </div>
          </div>

          {/* Energy Log Form */}
          <div className="fade-in">
            <EnergyLogForm onSuccess={handleEnergyLogged} />
          </div>

          {/* Charts and Data */}
          <div className="grid grid-2 fade-in">
            <WeeklyChart logs={summary.recentLogs} />
            <Leaderboard />
          </div>

          {/* Challenges and Achievements */}
          <div className="grid grid-2 fade-in">
            <ChallengesSection />
            <AchievementsList achievements={summary.recentAchievements} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;
