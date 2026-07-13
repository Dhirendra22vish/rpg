'use client';

import React, { useState } from 'react';
import { RoastItem } from '../app/config';
import styles from './RoastGenerator.module.css';

interface RoastProps {
  roasts: RoastItem[];
  friendName: string;
}

export const RoastGenerator: React.FC<RoastProps> = ({ roasts, friendName }) => {
  const [currentRoast, setCurrentRoast] = useState<RoastItem | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  // Play a quick synth beep using Web Audio API for interactive feedback
  const playBeep = (freq: number, type: OscillatorType, dur: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) {
      console.warn("Audio Context beep failed: ", e);
    }
  };

  const generateRandomRoast = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setCurrentRoast(null);

    // Play arcade spinning sound effect using synthetic oscillators
    let count = 0;
    const playTick = () => {
      if (count < 8) {
        playBeep(300 + count * 80, 'sine', 0.08);
        count++;
        setTimeout(playTick, 100);
      } else {
        // Final select beep
        const randomIndex = Math.floor(Math.random() * roasts.length);
        const selected = roasts[randomIndex];
        
        if (selected.severity === 'nuclear') {
          playBeep(220, 'sawtooth', 0.4);
        } else if (selected.severity === 'spicy') {
          playBeep(440, 'triangle', 0.25);
        } else {
          playBeep(587.33, 'sine', 0.15);
        }

        setCurrentRoast(selected);
        setIsSpinning(false);
      }
    };
    playTick();
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'nuclear': return '☢️ NUCLEAR ROAST';
      case 'spicy': return '🌶️ SPICY';
      default: return '🍃 MILD';
    }
  };

  const getSeverityClass = (severity: string) => {
    switch (severity) {
      case 'nuclear': return styles.nuclearBadge;
      case 'spicy': return styles.spicyBadge;
      default: return styles.mildBadge;
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <span className={styles.subtitle}>Interactive System</span>
          <h3 className={styles.title}>Roast-O-Matic 3000</h3>
        </div>
        <div className={`${styles.statusLight} ${isSpinning ? styles.statusSpinning : ''}`} />
      </div>

      <div className={styles.screen}>
        {isSpinning ? (
          <div className={styles.spinnerWrapper}>
            <span className={styles.scanningText}>ANALYZING WEAKNESSES...</span>
            <div className={styles.progressLine}>
              <div className={styles.progressFill} />
            </div>
          </div>
        ) : currentRoast ? (
          <div className={styles.roastResult}>
            <div className={`${styles.badge} ${getSeverityClass(currentRoast.severity)}`}>
              {getSeverityLabel(currentRoast.severity)}
            </div>
            <p className={styles.roastText}>
              &ldquo;{currentRoast.text.replace(/Bestie/g, friendName)}&rdquo;
            </p>
          </div>
        ) : (
          <div className={styles.idleState}>
            <span className={styles.idleEmoji}>🤖</span>
            <p className={styles.idleText}>Ready to incinerate {friendName}&apos;s self-esteem. Press button to begin.</p>
          </div>
        )}
      </div>

      <button
        onClick={generateRandomRoast}
        disabled={isSpinning}
        className={`${styles.fireBtn} ${isSpinning ? styles.fireBtnDisabled : ''}`}
      >
        {isSpinning ? "CALCULATING..." : "🔥 FIRE ROAST 🔥"}
      </button>
    </div>
  );
};
export default RoastGenerator;
