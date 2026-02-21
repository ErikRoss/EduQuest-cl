// Mock API — simulates Google Classroom, e-journal, and game data

// ─── SUBJECT → STAT MAPPING ────────────────────────────────────
export const getStatCategory = (subject) => {
    const map = {
        'Math': 'intelligence',
        'Science': 'intelligence',
        'Physics': 'intelligence',
        'Literature': 'eloquence',
        'English': 'eloquence',
        'Ukrainian': 'eloquence',
        'History': 'eloquence',
        'Art': 'creativity',
        'Music': 'creativity',
        'Design': 'creativity',
    };
    return map[subject] || 'intelligence';
};

// ─── MOCK USER ─────────────────────────────────────────────────
const MOCK_USER = {
    uid: 'user_123',
    name: 'Alex Student',
    role: 'student',
    avatar: 'mage',
    character_type: 'mage',
    xp: 450,
    level: 4,
    currency: { gold: 120, diamonds: 5 },
    stats: {
        intelligence: 42,
        eloquence: 28,
        creativity: 15,
    },
    inventory: ['avatar_skin_fire', 'weapon_wooden_staff'],
    equipped: {
        avatar: 'avatar_skin_fire',
        weapon: 'weapon_wooden_staff',
        armor: null,
    },
};

// ─── MOCK GRADES ───────────────────────────────────────────────
const MOCK_GRADES = [
    { id: 'g1', studentId: 'user_123', subject: 'Math', value: 11, timestamp: new Date(Date.now() - 86400000).toISOString(), source: 'google_classroom' },
    { id: 'g2', studentId: 'user_123', subject: 'Science', value: 9, timestamp: new Date(Date.now() - 172800000).toISOString(), source: 'e_journal' },
    { id: 'g3', studentId: 'user_123', subject: 'History', value: 12, timestamp: new Date(Date.now() - 345600000).toISOString(), source: 'e_journal' },
    { id: 'g4', studentId: 'user_123', subject: 'Art', value: 10, timestamp: new Date(Date.now() - 432000000).toISOString(), source: 'google_classroom' },
    { id: 'g5', studentId: 'user_123', subject: 'English', value: 8, timestamp: new Date(Date.now() - 518400000).toISOString(), source: 'e_journal' },
];

// ─── SHOP ITEMS ────────────────────────────────────────────────
export const SHOP_ITEMS = [
    { id: 'avatar_skin_fire', title: 'Fire Mage Skin', cost: 100, currency: 'gold', icon: '🔥', type: 'avatar', description: 'A fierce robe imbued with the power of fire.' },
    { id: 'avatar_skin_ice', title: 'Ice Warrior Skin', cost: 150, currency: 'gold', icon: '❄️', type: 'avatar', description: 'Sturdy armor carved from everlasting ice.' },
    { id: 'weapon_wooden_staff', title: 'Wooden Staff', cost: 20, currency: 'gold', icon: '🦯', type: 'weapon', description: 'A basic staff for novice spellcasters.' },
    { id: 'weapon_crystal_wand', title: 'Crystal Wand', cost: 200, currency: 'gold', icon: '🪄', type: 'weapon', description: 'Enhances magical focus significantly.' },
    { id: 'weapon_iron_sword', title: 'Iron Sword', cost: 150, currency: 'gold', icon: '🗡️', type: 'weapon', description: 'A reliable blade for close combat.' },
    { id: 'armor_leather_tunic', title: 'Leather Tunic', cost: 80, currency: 'gold', icon: '🧥', type: 'armor', description: 'Lightweight protection for beginners.' },
    { id: 'armor_mithril', title: 'Mithril Chainmail', cost: 10, currency: 'diamonds', icon: '🛡️', type: 'armor', description: 'Incredibly light yet tough as dragon scales.' },
    { id: 'title_scholar', title: '"The Scholar" Title', cost: 50, currency: 'gold', icon: '📜', type: 'title', description: 'Shows your dedication to knowledge.' },
    { id: 'boost_xp', title: 'Double XP Artifact (1h)', cost: 5, currency: 'diamonds', icon: '✨', type: 'boost', description: 'Consume to earn double XP for the next hour.', boostId: 'boost_xp' },
    { id: 'boost_math', title: 'Math XP Lens', cost: 3, currency: 'diamonds', icon: '🔬', type: 'boost', description: '+50% Intelligence XP for 1 hour.', boostId: 'boost_math' },
];

// ─── ALL ITEMS DICTIONARY ──────────────────────────────────────
export const ALL_ITEMS = {};
SHOP_ITEMS.forEach(item => { ALL_ITEMS[item.id] = item; });

// ─── LEADERBOARD ───────────────────────────────────────────────
export const MOCK_LEADERBOARD_GLOBAL = [
    { id: 1, name: 'Elena V.', level: 8, avatar: '🧝‍♀️', xp: 7200, className: '10-A' },
    { id: 2, name: 'Max G.', level: 7, avatar: '🥷', xp: 6800, className: '10-B' },
    { id: 3, name: 'Sophia R.', level: 6, avatar: '🧛‍♀️', xp: 5400, className: '10-A' },
    { id: 4, name: 'Alex Student', level: 4, avatar: '🧙‍♂️', xp: 3450, className: '10-A' },
    { id: 5, name: 'Olena K.', level: 4, avatar: '🧚‍♀️', xp: 3200, className: '10-B' },
    { id: 6, name: 'Danylo S.', level: 3, avatar: '🦸‍♂️', xp: 2800, className: '10-A' },
    { id: 7, name: 'Maria P.', level: 3, avatar: '🧝‍♀️', xp: 2500, className: '10-B' },
    { id: 8, name: 'Ivan T.', level: 2, avatar: '🧑‍🚀', xp: 1900, className: '10-A' },
];

export const MOCK_LEADERBOARD_CLASS = [
    { id: 1, name: 'Elena V.', level: 8, avatar: '🧝‍♀️', xp: 7200, className: '10-A' },
    { id: 3, name: 'Sophia R.', level: 6, avatar: '🧛‍♀️', xp: 5400, className: '10-A' },
    { id: 4, name: 'Alex Student', level: 4, avatar: '🧙‍♂️', xp: 3450, className: '10-A' },
    { id: 6, name: 'Danylo S.', level: 3, avatar: '🦸‍♂️', xp: 2800, className: '10-A' },
    { id: 8, name: 'Ivan T.', level: 2, avatar: '🧑‍🚀', xp: 1900, className: '10-A' },
];

// ─── QUIZ QUESTIONS ────────────────────────────────────────────
export const QUIZ_QUESTIONS = [
    {
        id: 'q1', subject: 'Math', difficulty: 'medium',
        question: 'What is the value of π (pi) rounded to 2 decimal places?',
        options: ['3.14', '3.41', '2.72', '3.16'],
        correctIndex: 0, xpReward: 50,
    },
    {
        id: 'q2', subject: 'Science', difficulty: 'easy',
        question: 'What planet is known as the Red Planet?',
        options: ['Venus', 'Jupiter', 'Mars', 'Saturn'],
        correctIndex: 2, xpReward: 30,
    },
    {
        id: 'q3', subject: 'History', difficulty: 'medium',
        question: 'In what year did Ukraine declare independence?',
        options: ['1989', '1991', '1993', '1990'],
        correctIndex: 1, xpReward: 50,
    },
    {
        id: 'q4', subject: 'English', difficulty: 'easy',
        question: 'Which of these words is a synonym for "happy"?',
        options: ['Melancholy', 'Elated', 'Furious', 'Exhausted'],
        correctIndex: 1, xpReward: 30,
    },
    {
        id: 'q5', subject: 'Art', difficulty: 'hard',
        question: 'Who painted "Starry Night"?',
        options: ['Claude Monet', 'Pablo Picasso', 'Vincent van Gogh', 'Salvador Dalí'],
        correctIndex: 2, xpReward: 80,
    },
    {
        id: 'q6', subject: 'Math', difficulty: 'hard',
        question: 'What is the derivative of x²?',
        options: ['x', '2x', '2', 'x³'],
        correctIndex: 1, xpReward: 80,
    },
    {
        id: 'q7', subject: 'Science', difficulty: 'medium',
        question: 'What is the chemical symbol for gold?',
        options: ['Go', 'Gd', 'Au', 'Ag'],
        correctIndex: 2, xpReward: 50,
    },
    {
        id: 'q8', subject: 'Ukrainian', difficulty: 'medium',
        question: 'Хто написав "Кобзар"?',
        options: ['Іван Франко', 'Леся Українка', 'Тарас Шевченко', 'Григорій Сковорода'],
        correctIndex: 2, xpReward: 50,
    },
];

// ─── FETCHERS ──────────────────────────────────────────────────
export const fetchUserProfile = async () => {
    return new Promise(resolve => setTimeout(() => resolve({ ...MOCK_USER }), 600));
};

export const fetchRecentGrades = async () => {
    return new Promise(resolve => setTimeout(() => resolve([...MOCK_GRADES]), 800));
};

// ─── REWARD CALCULATOR ─────────────────────────────────────────
export const processGradeReward = (gradeValue) => {
    let xp = 0;
    let gold = 0;
    let hasLootbox = false;

    if (gradeValue >= 1 && gradeValue <= 9) {
        // Small XP + proportional Gold
        xp = 10 * gradeValue;
        gold = 5 * gradeValue;
    } else if (gradeValue >= 10 && gradeValue <= 11) {
        // Medium XP + Gold + Bonus multiplier
        xp = 150 * (gradeValue === 11 ? 1.2 : 1);
        gold = 100 * (gradeValue === 11 ? 1.2 : 1);
    } else if (gradeValue === 12) {
        // High XP + Gold + 1 Mystery Lootbox
        xp = 300;
        gold = 250;
        hasLootbox = true;
    }

    return { xp: Math.round(xp), gold: Math.round(gold), hasLootbox };
};
