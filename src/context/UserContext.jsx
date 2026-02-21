import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchUserProfile, fetchRecentGrades, processGradeReward, getStatCategory } from '../services/api';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

const XP_PER_LEVEL = 1000;

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [grades, setGrades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeBoosts, setActiveBoosts] = useState({});

    useEffect(() => {
        const initData = async () => {
            setLoading(true);
            const [profile, recentGrades] = await Promise.all([
                fetchUserProfile(),
                fetchRecentGrades(),
            ]);
            setUser(profile);
            setGrades(recentGrades);
            setLoading(false);
        };
        initData();
    }, []);

    const syncNewGrade = (mockGradeValue, subject) => {
        const newGrade = {
            id: `g_new_${Date.now()}`,
            studentId: 'user_123',
            subject,
            value: mockGradeValue,
            timestamp: new Date().toISOString(),
            source: Math.random() > 0.5 ? 'google_classroom' : 'e_journal',
        };

        setGrades(prev => [newGrade, ...prev]);

        // Process Reward with active boosts
        const activeMultiplier = activeBoosts['boost_xp'] && activeBoosts['boost_xp'] > Date.now() ? 2 : 1;
        const reward = processGradeReward(mockGradeValue);
        const finalXp = reward.xp * activeMultiplier;

        // Determine stat to increment
        const statKey = getStatCategory(subject);
        const statIncrement = Math.round(mockGradeValue * 0.5);

        setUser(prev => {
            const newXp = prev.xp + finalXp;
            const levelUps = Math.floor(newXp / XP_PER_LEVEL);
            const newLevel = prev.level + levelUps;
            const remainderXp = newXp % XP_PER_LEVEL;

            return {
                ...prev,
                xp: remainderXp,
                level: newLevel,
                currency: {
                    ...prev.currency,
                    gold: prev.currency.gold + reward.gold,
                    diamonds: reward.hasLootbox ? prev.currency.diamonds + 1 : prev.currency.diamonds,
                },
                stats: {
                    ...prev.stats,
                    [statKey]: prev.stats[statKey] + statIncrement,
                },
            };
        });

        return { ...reward, xp: finalXp, statKey, statIncrement };
    };

    const purchaseItem = (cost, currencyType, itemId) => {
        if (user.currency[currencyType] >= cost) {
            setUser(prev => ({
                ...prev,
                currency: {
                    ...prev.currency,
                    [currencyType]: prev.currency[currencyType] - cost,
                },
                inventory: [...prev.inventory, itemId],
            }));
            return true;
        }
        return false;
    };

    const equipItem = (itemType, itemId) => {
        if (user.inventory.includes(itemId) || itemId === null) {
            setUser(prev => ({
                ...prev,
                equipped: {
                    ...prev.equipped,
                    [itemType]: itemId,
                },
            }));
            return true;
        }
        return false;
    };

    const consumeItem = (itemId) => {
        if (user.inventory.includes(itemId)) {
            setUser(prev => ({
                ...prev,
                inventory: prev.inventory.filter(id => id !== itemId),
            }));

            // Activate boost for 1 hour
            setActiveBoosts(prev => ({
                ...prev,
                [itemId]: Date.now() + 3600000,
            }));
            return true;
        }
        return false;
    };

    const addQuizXp = (xpAmount, subject) => {
        const statKey = getStatCategory(subject);
        const statIncrement = Math.round(xpAmount * 0.1);

        setUser(prev => {
            const newXp = prev.xp + xpAmount;
            const levelUps = Math.floor(newXp / XP_PER_LEVEL);
            const newLevel = prev.level + levelUps;
            const remainderXp = newXp % XP_PER_LEVEL;

            return {
                ...prev,
                xp: remainderXp,
                level: newLevel,
                stats: {
                    ...prev.stats,
                    [statKey]: prev.stats[statKey] + statIncrement,
                },
            };
        });
    };

    return (
        <UserContext.Provider value={{
            user, grades, loading,
            syncNewGrade, purchaseItem, equipItem, consumeItem, addQuizXp,
            activeBoosts, xpPerLevel: XP_PER_LEVEL,
        }}>
            {children}
        </UserContext.Provider>
    );
};
