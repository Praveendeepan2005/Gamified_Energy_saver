import React, { useState, useEffect } from 'react';
import { activityService } from '../services';
import { Quiz, QuizQuestion } from '../types';
import './Activities.css';

interface QuizModuleProps {
    onScoreUpdate?: () => void;
}

const QuizModule: React.FC<QuizModuleProps> = ({ onScoreUpdate }) => {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
            setLoading(true);
            const data = await activityService.getQuizzes();
            setQuizzes(data);
        } catch (error) {
            console.error('Error fetching quizzes:', error);
        } finally {
            setLoading(false);
        }
    };

    const startQuiz = async (quiz: Quiz) => {
        try {
            setLoading(true);
            const data = await activityService.getQuizQuestions(quiz.id);
            setQuestions(data);
            setCurrentQuiz(quiz);
            setCurrentQuestionIndex(0);
            setAnswers({});
            setShowResult(false);
            setFeedback(null);
        } catch (error) {
            console.error('Error fetching questions:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (option: string) => {
        const question = questions[currentQuestionIndex];
        const isCorrect = option === question.correct_option;

        setAnswers({ ...answers, [question.id]: option });
        setFeedback(question.feedback || (isCorrect ? "Correct!" : "Incorrect action."));

        if (isCorrect) setScore(score + 1);
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setFeedback(null);
        } else {
            submitQuiz();
        }
    };

    const submitQuiz = async () => {
        if (!currentQuiz) return;
        try {
            setSubmitting(true);
            const result = await activityService.submitQuiz({
                quizId: currentQuiz.id,
                score,
                answers
            });
            setShowResult(true);
            if (onScoreUpdate) onScoreUpdate();
        } catch (error) {
            console.error('Error submitting quiz:', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="learning-modules-list">
                {[1, 2, 3].map(i => (
                    <div key={i} className="card activity-list-item">
                        <div className="activity-info" style={{ width: '100%', marginRight: '24px' }}>
                            <div className="skeleton skeleton-title" style={{ width: '40%', height: '20px', marginBottom: '10px' }}></div>
                            <div className="skeleton skeleton-text" style={{ width: '80%', height: '14px' }}></div>
                        </div>
                        <div className="skeleton" style={{ width: '120px', height: '40px', borderRadius: '6px' }}></div>
                    </div>
                ))}
            </div>
        );
    }

    if (showResult) {
        return (
            <div className="card activity-card">
                <div className="card-header">
                    <h3 className="card-title">Learning Module Completed</h3>
                </div>
                <div className="card-body text-center">
                    <div className="score-display">
                        <span className="score-value">{score}</span>
                        <span className="score-total">/ {questions.length}</span>
                    </div>
                    <p className="activity-feedback">
                        {score === questions.length
                            ? "Excellent! You have a deep understanding of energy efficiency."
                            : "Good effort! Review the feedback to save even more energy."}
                    </p>
                    <button className="btn btn-primary" onClick={() => {
                        setCurrentQuiz(null);
                        setShowResult(false);
                        setScore(0);
                        fetchQuizzes();
                    }}>
                        Back to Modules
                    </button>
                </div>
            </div>
        );
    }

    if (currentQuiz && questions.length > 0) {
        const question = questions[currentQuestionIndex];
        const answered = !!answers[question.id];

        return (
            <div className="card activity-card">
                <div className="card-header">
                    <div className="flex-between">
                        <h3 className="card-title">{currentQuiz.title}</h3>
                        <span className="badge">Q{currentQuestionIndex + 1} of {questions.length}</span>
                    </div>
                </div>
                <div className="card-body">
                    <p className="question-text">{question.question_text}</p>
                    <div className="options-grid">
                        {['A', 'B', 'C', 'D'].map((opt) => {
                            const label = question[`option_${opt.toLowerCase()}` as keyof QuizQuestion];
                            if (!label) return null;

                            const isSelected = answers[question.id] === opt;
                            const isCorrect = opt === question.correct_option;

                            let className = "option-btn";
                            if (answered) {
                                if (isCorrect) className += " correct";
                                else if (isSelected) className += " incorrect";
                                else className += " disabled";
                            } else if (isSelected) {
                                className += " selected";
                            }

                            return (
                                <button
                                    key={opt}
                                    className={className}
                                    onClick={() => handleAnswer(opt)}
                                    disabled={answered}
                                >
                                    <div className="option-letter">{opt}</div>
                                    <div className="option-label">{label}</div>
                                    {answered && isCorrect && <span className="status-icon" style={{ color: 'var(--primary)', marginLeft: 'auto' }}>✓</span>}
                                    {answered && isSelected && !isCorrect && <span className="status-icon" style={{ color: 'var(--error)', marginLeft: 'auto' }}>✗</span>}
                                </button>
                            );
                        })}
                    </div>

                    {feedback && (
                        <div className={`feedback-box ${answers[question.id] === question.correct_option ? 'success' : 'info'}`}>
                            {feedback}
                        </div>
                    )}

                    {answered && (
                        <button className="btn btn-primary full-width mt-4" onClick={nextQuestion}>
                            {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
                        </button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="learning-modules-list">
            {quizzes.length === 0 ? (
                <div className="card empty-card">
                    <p>No new learning modules available at this moment. Daily checks are recommended.</p>
                </div>
            ) : (
                quizzes.map(quiz => (
                    <div key={quiz.id} className="card activity-list-item">
                        <div className="activity-info">
                            <h4>{quiz.title}</h4>
                            <p>{quiz.description}</p>
                        </div>
                        <button className="btn btn-outline" onClick={() => startQuiz(quiz)}>
                            Start Module
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default QuizModule;
