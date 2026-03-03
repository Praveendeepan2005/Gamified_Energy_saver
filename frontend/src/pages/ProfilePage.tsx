import React, { useState, useEffect } from 'react';
import { profileService, dashboardService, authService } from '../services';
import { Achievement } from '../types';
import ChallengeHeatmap from '../components/ChallengeHeatmap';
import AchievementsList from '../components/AchievementsList';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ProfilePage.css';

interface ProfileData {
    profile: {
        family_name: string;
        email: string;
        members: number;
        joined_at: string;
        total_score: number;
        level: number;
        leaderboard_position: number | string;
    };
    stats: {
        current_streak: number;
        longest_streak: number;
        total_challenges: number;
        unique_challenges: number;
        total_achievements: number;
        total_logs: number;
    };
}

const ProfilePage: React.FC = () => {
    const [data, setData] = useState<ProfileData | null>(null);
    const [loading, setLoading] = useState(true);
    const [achievements, setAchievements] = useState<Achievement[]>([]);


    const fetchProfileData = async () => {
        try {
            setLoading(true);
            const [profileResponse, achievementsResponse] = await Promise.all([
                profileService.getSummary(),
                dashboardService.getAchievements()
            ]);
            setData(profileResponse);
            setAchievements(achievementsResponse.achievements);
        } catch (error) {
            console.error('Error fetching profile data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfileData();
    }, []);



    const handleLogout = () => {
        authService.logout();
        window.location.href = '/login';
    };

    if (loading) {
        return (
            <div className="profile-page">
                <Navbar />
                <div className="container" style={{ paddingTop: '32px' }}>
                    <div className="skeleton skeleton-title" style={{ width: '250px' }}></div>
                    <div className="profile-grid">
                        <div className="profile-sidebar">
                            <div className="card skeleton skeleton-rect" style={{ height: '400px' }}></div>
                        </div>
                        <div className="profile-main">
                            <div className="grid grid-4" style={{ gap: '16px' }}>
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="card skeleton skeleton-rect" style={{ height: '80px' }}></div>
                                ))}
                            </div>
                            <div className="card skeleton skeleton-rect" style={{ height: '200px', marginTop: '32px' }}></div>
                            <div className="grid grid-2" style={{ gap: '32px', marginTop: '32px' }}>
                                <div className="card skeleton skeleton-rect" style={{ height: '300px' }}></div>
                                <div className="card skeleton skeleton-rect" style={{ height: '300px' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="error-container">
                <Navbar />
                <p>Failed to load profile data. Please try again later.</p>
            </div>
        );
    }

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
            day: 'numeric'
        });
    };

    return (
        <div className="profile-page">
            <Navbar />
            <div className="container">
                <h1 className="page-title">Family Profile</h1>

                <div className="profile-grid">
                    {/* Section 1: Family Details */}
                    <div className="profile-sidebar">
                        <div className="card family-info-card">
                            <div className="user-avatar-large">
                                {data.profile.family_name.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="family-name">{data.profile.family_name}</h2>
                            <p className="family-email">{data.profile.email}</p>

                            <div className="info-list">
                                <div className="info-item">
                                    <span className="label">Members</span>
                                    <span className="value">{data.profile.members}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Joined</span>
                                    <span className="value">{formatDate(data.profile.joined_at)}</span>
                                </div>
                            </div>

                            <div className="action-buttons">
                                <button className="btn btn-outline btn-full logout-btn" onClick={handleLogout}>
                                    Logout
                                </button>
                            </div>
                        </div>


                    </div>

                    <div className="profile-main">
                        {/* Section 2: Performance Summary Pills */}
                        <div className="stats-row">
                            <div className="stat-pill">
                                <div className="stat-icon">Total</div>
                                <div className="stat-info">
                                    <span className="stat-val">{data.profile.total_score.toLocaleString()}</span>
                                    <span className="stat-lab">Total Points</span>
                                </div>
                            </div>
                            <div className="stat-pill">
                                <div className="stat-icon">⬆️</div>
                                <div className="stat-info">
                                    <span className="stat-val">Level {data.profile.level}</span>
                                    <span className="stat-lab">Energy Saver</span>
                                </div>
                            </div>
                            <div className="stat-pill">
                                <div className="stat-icon">Strk</div>
                                <div className="stat-info">
                                    <span className="stat-val">{data.stats.current_streak} days</span>
                                    <span className="stat-lab">Current Streak</span>
                                </div>
                            </div>
                            <div className="stat-pill">
                                <div className="stat-icon">Rank</div>
                                <div className="stat-info">
                                    <span className="stat-val">#{data.profile.leaderboard_position}</span>
                                    <span className="stat-lab">Global Rank</span>
                                </div>
                            </div>
                        </div>

                        {/* Section 3: Heatmap */}
                        <div className="heatmap-section section-block">
                            <ChallengeHeatmap />
                        </div>

                        {/* Section 4 & 5: Achievements & Detailed Stats */}
                        <div className="detailed-grid">
                            <div className="section-block">
                                <AchievementsList achievements={achievements} />
                            </div>

                            <div className="card stats-card section-block">
                                <h3>Challenge Statistics</h3>
                                <div className="stats-list">
                                    <div className="stat-item">
                                        <span className="stat-label">Total Challenge Completions</span>
                                        <span className="stat-value">{data.stats.total_challenges}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Unique Challenges Mastered</span>
                                        <span className="stat-value">{data.stats.unique_challenges}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Total Energy Logs</span>
                                        <span className="stat-value">{data.stats.total_logs}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Best Streak Ever</span>
                                        <span className="stat-value">{data.stats.longest_streak} days</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Achievements Unlocked</span>
                                        <span className="stat-value">{data.stats.total_achievements}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProfilePage;
