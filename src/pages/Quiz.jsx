import React, { useState, useCallback } from 'react';
import { useUser } from '../context/UserContext';
import { QUIZ_QUESTIONS, getStatCategory } from '../services/api';
import { BrainCircuit, CheckCircle, XCircle, ArrowRight, RotateCcw, Zap } from 'lucide-react';
import './Quiz.css';

const Quiz = () => {
    const { user, loading, addQuizXp } = useUser();
    const [quizState, setQuizState] = useState('idle'); // idle, active, result
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [score, setScore] = useState({ correct: 0, total: 0, xpEarned: 0 });
    const [shuffledQuestions, setShuffledQuestions] = useState([]);

    const startQuiz = useCallback(() => {
        const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 5);
        setShuffledQuestions(shuffled);
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setScore({ correct: 0, total: 0, xpEarned: 0 });
        setQuizState('active');
    }, []);

    if (loading || !user) return <div className="page-container"><h2>Loading Quiz Arena...</h2></div>;

    const currentQuestion = shuffledQuestions[currentIndex];

    const handleAnswer = (optionIndex) => {
        if (showFeedback) return;
        setSelectedAnswer(optionIndex);
        setShowFeedback(true);

        const isCorrect = optionIndex === currentQuestion.correctIndex;
        if (isCorrect) {
            addQuizXp(currentQuestion.xpReward, currentQuestion.subject);
            setScore(prev => ({
                correct: prev.correct + 1,
                total: prev.total + 1,
                xpEarned: prev.xpEarned + currentQuestion.xpReward,
            }));
        } else {
            setScore(prev => ({ ...prev, total: prev.total + 1 }));
        }
    };

    const handleNext = () => {
        if (currentIndex + 1 >= shuffledQuestions.length) {
            setQuizState('result');
        } else {
            setCurrentIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setShowFeedback(false);
        }
    };

    // IDLE state
    if (quizState === 'idle') {
        return (
            <div className="page-container quiz-page">
                <header className="quiz-header">
                    <h1>Quiz Arena</h1>
                    <p>Test your knowledge and earn XP!</p>
                </header>

                <div className="quiz-start-card">
                    <div className="quiz-start-icon">
                        <BrainCircuit size={64} />
                    </div>
                    <h2>Ready to Challenge Yourself?</h2>
                    <p>Answer 5 random questions across all subjects. Earn XP and boost your hero stats for each correct answer!</p>

                    <div className="quiz-rules">
                        <div className="rule">
                            <Zap size={18} />
                            <span>Instant XP for correct answers</span>
                        </div>
                        <div className="rule">
                            <CheckCircle size={18} />
                            <span>Stats grow based on subject category</span>
                        </div>
                    </div>

                    <button className="start-quiz-btn" onClick={startQuiz} id="start-quiz-button">
                        Start Quiz
                    </button>
                </div>
            </div>
        );
    }

    // RESULT state
    if (quizState === 'result') {
        const percentage = Math.round((score.correct / score.total) * 100);
        return (
            <div className="page-container quiz-page">
                <header className="quiz-header">
                    <h1>Quiz Complete!</h1>
                </header>

                <div className="quiz-result-card">
                    <div className="result-emoji">
                        {percentage >= 80 ? '🏆' : percentage >= 60 ? '⭐' : percentage >= 40 ? '💪' : '📚'}
                    </div>
                    <h2>{percentage >= 80 ? 'Outstanding!' : percentage >= 60 ? 'Great Job!' : percentage >= 40 ? 'Keep Going!' : 'Study More!'}</h2>
                    <div className="result-stats">
                        <div className="result-stat">
                            <span className="result-value">{score.correct}/{score.total}</span>
                            <span className="result-label">Correct</span>
                        </div>
                        <div className="result-stat">
                            <span className="result-value">{percentage}%</span>
                            <span className="result-label">Accuracy</span>
                        </div>
                        <div className="result-stat">
                            <span className="result-value">+{score.xpEarned}</span>
                            <span className="result-label">XP Earned</span>
                        </div>
                    </div>
                    <button className="start-quiz-btn" onClick={startQuiz}>
                        <RotateCcw size={18} />
                        Play Again
                    </button>
                </div>
            </div>
        );
    }

    // ACTIVE state
    return (
        <div className="page-container quiz-page">
            <header className="quiz-header">
                <h1>Quiz Arena</h1>
                <div className="quiz-progress">
                    <span>Question {currentIndex + 1} of {shuffledQuestions.length}</span>
                    <div className="quiz-progress-bar">
                        <div className="quiz-progress-fill" style={{ width: `${((currentIndex + 1) / shuffledQuestions.length) * 100}%` }}></div>
                    </div>
                </div>
            </header>

            <div className="quiz-card">
                <div className="question-meta">
                    <span className="subject-tag">{currentQuestion.subject}</span>
                    <span className={`difficulty-tag ${currentQuestion.difficulty}`}>{currentQuestion.difficulty}</span>
                    <span className="xp-tag">+{currentQuestion.xpReward} XP</span>
                </div>

                <h2 className="question-text">{currentQuestion.question}</h2>

                <div className="options-grid">
                    {currentQuestion.options.map((option, idx) => {
                        let optionClass = 'option-btn';
                        if (showFeedback) {
                            if (idx === currentQuestion.correctIndex) optionClass += ' correct';
                            else if (idx === selectedAnswer && idx !== currentQuestion.correctIndex) optionClass += ' wrong';
                        } else if (idx === selectedAnswer) {
                            optionClass += ' selected';
                        }

                        return (
                            <button
                                key={idx}
                                className={optionClass}
                                onClick={() => handleAnswer(idx)}
                                disabled={showFeedback}
                            >
                                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                                <span className="option-text">{option}</span>
                                {showFeedback && idx === currentQuestion.correctIndex && <CheckCircle size={20} className="feedback-icon" />}
                                {showFeedback && idx === selectedAnswer && idx !== currentQuestion.correctIndex && <XCircle size={20} className="feedback-icon" />}
                            </button>
                        );
                    })}
                </div>

                {showFeedback && (
                    <div className="feedback-area">
                        <div className={`feedback-message ${selectedAnswer === currentQuestion.correctIndex ? 'correct' : 'wrong'}`}>
                            {selectedAnswer === currentQuestion.correctIndex
                                ? `✅ Correct! +${currentQuestion.xpReward} XP (+${getStatCategory(currentQuestion.subject)})`
                                : `❌ Wrong! The answer was: ${currentQuestion.options[currentQuestion.correctIndex]}`
                            }
                        </div>
                        <button className="next-btn" onClick={handleNext}>
                            {currentIndex + 1 >= shuffledQuestions.length ? 'See Results' : 'Next Question'}
                            <ArrowRight size={18} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Quiz;
