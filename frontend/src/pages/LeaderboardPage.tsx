import React, { useState, useEffect } from 'react';
import { dashboardService } from '../services';
import { LeaderboardEntry } from '../types';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './LeaderboardPage.css';

const LeaderboardPage: React.FC = () => {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [timeframe, setTimeframe] = useState<'overall' | 'weekly' | 'monthly'>('overall');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                setLoading(true);
                const data = await dashboardService.getLeaderboard(100, timeframe); // Fetch with timeframe
                setLeaderboard(data.leaderboard);
            } catch (error) {
                console.error('Error fetching leaderboard:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaderboard();
    }, [timeframe]);

    const filteredLeaderboard = leaderboard.filter(entry =>
        entry.family_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getRankBadge = (rank: number) => {
        if (rank === 1) return <span className="rank-badge rank-1">1st</span>;
        if (rank === 2) return <span className="rank-badge rank-2">2nd</span>;
        if (rank === 3) return <span className="rank-badge rank-3">3rd</span>;
        return <span className="rank-badge rank-other">{rank}</span>;
    };

    const getLevelColor = (level: number) => {
        if (level >= 10) return '#7c3aed'; // Earth Guardian - Purple
        if (level >= 8) return '#2563eb'; // Expert - Blue
        if (level >= 5) return '#10b981'; // Hero - Green
        return '#6b7280'; // Beginner - Gray
    };

    return (
        <>
            <Navbar />
            <div className="leaderboard-page fade-in">
                <div className="container">
                    <div className="leaderboard-header">
                        <div className="header-content">
                            <h1>Community Leaderboard</h1>
                            <p>See who's leading the way in energy conservation!</p>
                        </div>
                        <div className="leaderboard-actions">
                            <div className="search-box">
                                <span className="search-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="Search family name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="leaderboard-filters">
                                <button
                                    className={`filter-btn ${timeframe === 'overall' ? 'active' : ''}`}
                                    onClick={() => setTimeframe('overall')}
                                >
                                    Overall
                                </button>
                                <button
                                    className={`filter-btn ${timeframe === 'weekly' ? 'active' : ''}`}
                                    onClick={() => setTimeframe('weekly')}
                                >
                                    Weekly
                                </button>
                                <button
                                    className={`filter-btn ${timeframe === 'monthly' ? 'active' : ''}`}
                                    onClick={() => setTimeframe('monthly')}
                                >
                                    Monthly
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="leaderboard-table-card">
                        {loading ? (
                            <div className="table-responsive">
                                <table className="leaderboard-table">
                                    <thead>
                                        <tr>
                                            <th className="th-rank">Rank</th>
                                            <th className="th-family">Family</th>
                                            <th className="th-level">Level</th>
                                            <th className="th-members">Members</th>
                                            <th className="th-score text-right">Total Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Array.from({ length: 10 }).map((_, i) => (
                                            <tr key={i}>
                                                <td className="td-rank"><div className="skeleton" style={{ height: '24px', width: '30px' }}></div></td>
                                                <td className="td-family"><div className="skeleton" style={{ height: '24px', width: '150px' }}></div></td>
                                                <td className="td-level"><div className="skeleton" style={{ height: '24px', width: '80px', borderRadius: '12px' }}></div></td>
                                                <td className="td-members"><div className="skeleton" style={{ height: '24px', width: '40px' }}></div></td>
                                                <td className="td-score text-right"><div className="skeleton" style={{ height: '24px', width: '60px', marginLeft: 'auto' }}></div></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : filteredLeaderboard.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <h3>No results found</h3>
                                <p>We couldn't find any family matching "{searchTerm}"</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="leaderboard-table">
                                    <thead>
                                        <tr>
                                            <th className="th-rank">Rank</th>
                                            <th className="th-family">Family</th>
                                            <th className="th-level">Level</th>
                                            <th className="th-members">Members</th>
                                            <th className="th-score text-right">Total Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredLeaderboard.map((entry) => (
                                            <tr key={entry.id} className={entry?.rank && entry.rank <= 3 ? `top-rank rank-${entry.rank}` : ''}>
                                                <td className="td-rank">
                                                    {getRankBadge(entry?.rank || 0)}
                                                </td>
                                                <td className="td-family">
                                                    <div className="family-info">
                                                        <span className="family-name">{entry?.family_name || 'Unknown Family'}</span>
                                                    </div>
                                                </td>
                                                <td className="td-level">
                                                    <span
                                                        className="level-tag"
                                                        style={{
                                                            backgroundColor: `${getLevelColor(entry?.level || 1)}15`,
                                                            color: getLevelColor(entry?.level || 1),
                                                            border: `1px solid ${getLevelColor(entry?.level || 1)}40`
                                                        }}
                                                    >
                                                        Level {entry?.level || 1}
                                                    </span>
                                                </td>
                                                <td className="td-members">
                                                    <span className="members-count">
                                                        {entry?.members || 0}
                                                        <svg className="member-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                                        </svg>
                                                    </span>
                                                </td>
                                                <td className="td-score text-right">
                                                    <span className="score-value">
                                                        {(entry?.total_score ?? 0).toLocaleString()}
                                                    </span>
                                                    <span className="score-label"> pts</span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default LeaderboardPage;
