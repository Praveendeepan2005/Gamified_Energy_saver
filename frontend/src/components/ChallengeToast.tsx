import React, { useEffect, useState } from 'react';
import './ChallengeToast.css';

export interface CompletedChallenge {
    name: string;
    description: string;   // professional motivational message from the backend
    category?: string;
    rewardPoints?: number;
    isChallenge: boolean;
}

interface ChallengeToastProps {
    challenges: CompletedChallenge[];
    onDismissAll: () => void;
}

interface ToastItem extends CompletedChallenge {
    id: number;
    exiting: boolean;
}

const TOAST_DURATION_MS = 8000;

const ChallengeToast: React.FC<ChallengeToastProps> = ({ challenges, onDismissAll }) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);

    // When a new batch of completed challenges arrives, create toast items
    useEffect(() => {
        if (!challenges.length) return;

        const newToasts: ToastItem[] = challenges.map((c, i) => ({
            ...c,
            id: Date.now() + i,
            exiting: false,
        }));

        setToasts(newToasts);

        // Auto-dismiss each toast after TOAST_DURATION_MS
        newToasts.forEach(t => {
            setTimeout(() => dismissToast(t.id), TOAST_DURATION_MS);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [challenges]);

    // When all toasts are gone, notify parent to clear state
    useEffect(() => {
        if (toasts.length === 0 && challenges.length > 0) {
            onDismissAll();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [toasts]);

    const dismissToast = (id: number) => {
        // Trigger exit animation first
        setToasts(prev =>
            prev.map(t => t.id === id ? { ...t, exiting: true } : t)
        );
        // Remove from DOM after transition
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 350);
    };

    if (!toasts.length) return null;

    const categoryLabel = (cat?: string) =>
        cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : 'Challenge';

    return (
        <div className="toast-stack" role="status" aria-live="polite" aria-label="Challenge notifications">
            {toasts.map(t => (
                <div
                    key={t.id}
                    className={`challenge-toast${t.exiting ? ' toast-exit' : ' toast-enter'}`}
                    role="alert"
                >
                    {/* Left accent bar — category colour applied via CSS class */}
                    <div className={`toast-accent cat-accent-${t.category || 'default'}`} aria-hidden="true" />

                    {/* Icon */}
                    <div className="toast-icon" aria-hidden="true">
                        {/* Simple SVG checkmark — no emojis */}
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                            strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6L9 17l-5-5" />
                        </svg>
                    </div>

                    {/* Content */}
                    <div className="toast-body">
                        <div className="toast-meta">
                            <span className={`toast-category-badge cat-${t.category || 'default'}`}>
                                {categoryLabel(t.category)}
                            </span>
                            {t.rewardPoints != null && (
                                <span className="toast-reward">+{t.rewardPoints} pts</span>
                            )}
                        </div>
                        <p className="toast-title">{t.name}</p>
                        <p className="toast-message">{t.description}</p>

                        {/* Progress bar showing auto-dismiss countdown */}
                        <div className="toast-progress-track" aria-hidden="true">
                            <div
                                className="toast-progress-bar"
                                style={{ animationDuration: `${TOAST_DURATION_MS}ms` }}
                            />
                        </div>
                    </div>

                    {/* Dismiss button */}
                    <button
                        className="toast-close"
                        onClick={() => dismissToast(t.id)}
                        aria-label="Dismiss notification"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ChallengeToast;
