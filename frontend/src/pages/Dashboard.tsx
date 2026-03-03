import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services';
import { DashboardSummary } from '../types';
import EnergyScoreCard from '../components/EnergyScoreCard';
import EnergyLogForm from '../components/EnergyLogForm';
import WeeklyChart from '../components/WeeklyChart';
import StreakTracker from '../components/StreakTracker';
import Leaderboard from '../components/Leaderboard';
import ChallengesSection from '../components/ChallengesSection';
import AchievementsList from '../components/AchievementsList';
import ChallengeToast, { CompletedChallenge } from '../components/ChallengeToast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { family } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [motivationalMessage, setMotivationalMessage] = useState('');
  const [completedChallenges, setCompletedChallenges] = useState<CompletedChallenge[]>([]);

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

  const handleEnergyLogged = (message: string, resultData?: any) => {
    setMotivationalMessage(message);
    fetchDashboard();

    // Extract completed challenges from the API scoring result and
    // pass them to the toast system — one notification per challenge.
    if (resultData?.scoring?.achievements) {
      const challenges: CompletedChallenge[] = resultData.scoring.achievements.filter(
        (a: any) => a.isChallenge
      );
      if (challenges.length > 0) {
        setCompletedChallenges(challenges);
      }
    }

    // Clear general motivational message after 5 s
    setTimeout(() => {
      setMotivationalMessage('');
    }, 5000);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="dashboard-container">
          <div className="container">
            <div className="skeleton-title skeleton mb-8" style={{ height: '40px', width: '300px' }}></div>

            <div className="grid grid-3 mb-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="card skeleton-rect skeleton" style={{ height: '160px' }}></div>
              ))}
            </div>

            <div className="card skeleton-rect skeleton mb-8" style={{ height: '120px' }}></div>

            <div className="grid grid-2">
              <div className="card skeleton-rect skeleton" style={{ height: '300px' }}></div>
              <div className="card skeleton-rect skeleton" style={{ height: '300px' }}></div>
            </div>
          </div>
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
            <h1>Welcome back, {family?.family_name}</h1>
            <p>Dashboard Overview</p>
          </div>

          {/* General energy-log motivational message banner */}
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
              <div className="card-header">
                <h3 className="card-title" style={{ fontSize: '15px' }}>
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ opacity: 0.8 }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Weekly Activity
                </h3>
              </div>
              <div className="stat-card-body">
                <div className="stat-value">{summary.weeklyStats.entries}</div>
                <div className="stat-label">Logs this week</div>
              </div>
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

      {/* Challenge completion toast notifications — rendered outside dashboard flow
          so they sit in a fixed position on screen regardless of scroll position */}
      <ChallengeToast
        challenges={completedChallenges}
        onDismissAll={() => setCompletedChallenges([])}
      />

      <Footer />
    </>
  );
};

export default Dashboard;
