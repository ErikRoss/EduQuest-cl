import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { MOCK_LEADERBOARD_GLOBAL, MOCK_LEADERBOARD_CLASS } from '../services/api';
import { Trophy, Crown, Medal, Award } from 'lucide-react';
import './Leaderboard.css';

const Leaderboard = () => {
    const { user, loading } = useUser();
    const [activeTab, setActiveTab] = useState('global');

    if (loading || !user) return <div className="page-container"><h2>Loading Leaderboard...</h2></div>;

    const data = activeTab === 'global' ? MOCK_LEADERBOARD_GLOBAL : MOCK_LEADERBOARD_CLASS;

    const getRankIcon = (index) => {
        if (index === 0) return <Crown size={22} className="rank-icon gold" />;
        if (index === 1) return <Medal size={22} className="rank-icon silver" />;
        if (index === 2) return <Award size={22} className="rank-icon bronze" />;
        return <span className="rank-number">#{index + 1}</span>;
    };

    return (
        <div className="page-container leaderboard-page">
            <header className="leaderboard-header">
                <div>
                    <h1>Leaderboard</h1>
                    <p>See how you rank against your peers.</p>
                </div>
                <Trophy size={40} className="header-trophy" />
            </header>

            {/* Tab Switcher */}
            <div className="tab-switcher">
                <button
                    className={activeTab === 'global' ? 'tab active' : 'tab'}
                    onClick={() => setActiveTab('global')}
                    id="tab-global"
                >
                    🌍 Global
                </button>
                <button
                    className={activeTab === 'class' ? 'tab active' : 'tab'}
                    onClick={() => setActiveTab('class')}
                    id="tab-class"
                >
                    🏫 Class 10-A
                </button>
            </div>

            {/* Leaderboard List */}
            <div className="leaderboard-list">
                {data.map((student, index) => {
                    const isCurrentUser = student.name === user.name;
                    return (
                        <div
                            key={student.id}
                            className={`leaderboard-row ${isCurrentUser ? 'highlight' : ''} ${index < 3 ? 'top-three' : ''}`}
                        >
                            <div className="rank-col">
                                {getRankIcon(index)}
                            </div>
                            <div className="player-avatar">{student.avatar}</div>
                            <div className="player-info">
                                <h4>{student.name} {isCurrentUser && <span className="you-badge">YOU</span>}</h4>
                                <p>Level {student.level} · {student.className}</p>
                            </div>
                            <div className="player-xp">
                                <span className="xp-number">{student.xp.toLocaleString()}</span>
                                <span className="xp-unit">XP</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Leaderboard;
