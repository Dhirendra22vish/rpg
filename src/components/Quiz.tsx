'use client';

import React, { useState } from 'react';
import { QuizQuestion } from '../app/config';
import styles from './Quiz.module.css';

interface QuizProps {
  questions: QuizQuestion[];
  friendName: string;
}

export const Quiz: React.FC<QuizProps> = ({ questions, friendName }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0); // Tracks how many funny/correct choices they made
  const [outcomeMessage, setOutcomeMessage] = useState<string>('');

  const handleOptionClick = (optionIdx: number) => {
    if (selectedOpt !== null) return; // Answer already selected
    setSelectedOpt(optionIdx);

    const outcome = questions[currentIdx].funnyOutcomes[optionIdx];
    setOutcomeMessage(outcome);

    // If it's a funny roast-accurate option (usually index 1, 2, or 3 based on questions)
    // let's award a funny "Bestie Point"
    if (optionIdx !== 0) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setOutcomeMessage('');
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setOutcomeMessage('');
    setQuizComplete(false);
    setScore(0);
  };

  const getEvaluation = () => {
    if (score === 3) return {
      title: "Partners in Crime (Extreme Synergy)",
      desc: `You know ${friendName} dangerously well. You probably share the same single brain cell. Beware, the FBI is watching your combined chaos.`,
      badge: "🚨 Toxic BFFs 🚨"
    };
    if (score >= 1) return {
      title: "Average Tolerable Friend",
      desc: `You know enough to roast them, but not enough to bail them out of jail without asking questions. Solid 7/10 friendship.`,
      badge: "🍔 Snack Buddies 🍔"
    };
    return {
      title: "Are you sure you guys are friends?",
      desc: `You chose all the sensible/boring options. Are you their accountant, or did you just meet them in the hallway? Go buy them tacos and learn their secrets.`,
      badge: "🤷 Polite Acquaintance 🤷"
    };
  };

  if (quizComplete) {
    const evaluation = getEvaluation();
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.icon}>🎓</span>
          <h3 className={styles.title}>Friendship Report Card</h3>
        </div>
        <div className={styles.completeBody}>
          <div className={styles.badge}>{evaluation.badge}</div>
          <h4 className={styles.evalTitle}>{evaluation.title}</h4>
          <p className={styles.evalDesc}>{evaluation.desc}</p>
          <button onClick={handleRestart} className={styles.actionBtn}>
            Take Roast Quiz Again
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.badge}>Question {currentIdx + 1}/{questions.length}</span>
        <h3 className={styles.questionTitle}>{q.question}</h3>
      </div>

      <div className={styles.optionsGrid}>
        {q.options.map((opt, idx) => {
          let optClass = styles.optionBtn;
          if (selectedOpt !== null) {
            if (selectedOpt === idx) {
              optClass += ` ${styles.optionSelected}`;
            } else {
              optClass += ` ${styles.optionDisabled}`;
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={selectedOpt !== null}
              className={optClass}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selectedOpt !== null && (
        <div className={styles.outcomeContainer}>
          <div className={styles.outcomeIndicator}>
            <span>📢 Review:</span>
          </div>
          <p className={styles.outcomeText}>{outcomeMessage}</p>
          <button onClick={handleNext} className={styles.actionBtn}>
            {currentIdx === questions.length - 1 ? "Get Results" : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
};
export default Quiz;
