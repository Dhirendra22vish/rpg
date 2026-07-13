'use client';

import React, { useState } from 'react';
import { GFConfig } from '../app/config';
import styles from './GfCorner.module.css';

interface GfCornerProps {
  config: GFConfig;
  friendName: string;
}

const MOODS = [
  { text: "Mangal Bhaari (Mars Dominating): Peak anger state. Stand at a safe distance and apologize.", threat: "CRITICAL 🚨" },
  { text: "Shani Ki Dhrishti (Saturn's Glare): You forgot an important date. Start chanting Hanuman Chalisa.", threat: "CRITICAL 🚨" },
  { text: "Satvik Mode: Quiet, peaceful, but secretly plotting your astrological doom.", threat: "HIGH 🌶️" },
  { text: "Hungry (Desire for Prasad): Deploy Paneer Tikka / Momos immediately.", threat: "MEDIUM ⚠️" },
  { text: "Gunas Matched: Rare auspicious alignment. You are safe for the next 2 hours.", threat: "STABLE 🍃" }
];

export const GfCorner: React.FC<GfCornerProps> = ({ config, friendName }) => {
  const [currentMood, setCurrentMood] = useState<typeof MOODS[0] | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const playSynthBeep = (freq: number, type: OscillatorType, dur: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      // Audio fallback silent
    }
  };

  const handleScanMood = () => {
    if (isScanning) return;
    setIsScanning(true);
    setCurrentMood(null);

    let ticks = 0;
    const playTick = () => {
      if (ticks < 10) {
        playSynthBeep(400 + ticks * 50, 'triangle', 0.08);
        ticks++;
        setTimeout(playTick, 120);
      } else {
        playSynthBeep(523.25, 'sine', 0.25);
        const randomMood = MOODS[Math.floor(Math.random() * MOODS.length)];
        setCurrentMood(randomMood);
        setIsScanning(false);
      }
    };
    playTick();
  };

  return (
    <div className={styles.card}>
      <div className={styles.glowBg} />
      
      <div className={styles.header}>
        <span className={styles.heartIcon}>🕉️</span>
        <div className={styles.titleWrapper}>
          <span className={styles.subtitle}>Astro & Sanskar Diagnostics</span>
          <h3 className={styles.title}>Pandit {config.name}&apos;s Sanskari Zone</h3>
        </div>
      </div>

      <p className={styles.introText}>
        Matchmaking parameters and Grah Dasha diagnostics for {friendName}. Monitor carefully to avoid getting your Kundali cursed.
      </p>

      <div className={styles.scanSection}>
        <h4 className={styles.sectionTitle}>🔮 Real-time Grah & Nakshatra Mood Scanner</h4>
        <div className={styles.screen}>
          {isScanning ? (
            <div className={styles.scanningWrapper}>
              <span className={styles.scanText}>CALCULATING KUNDALI VIBES...</span>
              <div className={styles.pulseBar} />
            </div>
          ) : currentMood ? (
            <div className={styles.moodResult}>
              <span className={styles.threatBadge}>Grah Position: {currentMood.threat}</span>
              <p className={styles.moodText}>{currentMood.text}</p>
            </div>
          ) : (
            <div className={styles.idleState}>
              <span className={styles.idleHeart}>🔔</span>
              <p className={styles.idleText}>Ready to calculate planetary alignments for {config.name}.</p>
            </div>
          )}
        </div>
        <button onClick={handleScanMood} disabled={isScanning} className={styles.scanBtn}>
          {isScanning ? "ALCHEMIZING HOROSCOPE..." : `CALCULATE GRAH DASHA`}
        </button>
      </div>

      {/* Complaint logs */}
      <div className={styles.complaintSection}>
        <h4 className={styles.sectionTitle}>📋 Astrological Doshas & Complaints Log</h4>
        <div className={styles.complaintsGrid}>
          {config.complaints.map((item, idx) => (
            <div key={idx} className={styles.complaintRow}>
              <div className={styles.complaintMeta}>
                <span className={styles.complaintLabel}>{item.label}</span>
                <span className={styles.complaintValue}>{item.value}</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: `${item.percentage}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Namita Translator */}
      <div className={styles.translatorSection}>
        <h4 className={styles.sectionTitle}>📖 The Sanskari Phrase Decoder</h4>
        <p className={styles.helpText}>Hover / tap on a phrase to reveal what she actually means:</p>
        
        <div className={styles.dictionaryList}>
          {config.phraseTranslations.map((phrase, idx) => (
            <div key={idx} className={styles.dictItem}>
              <div className={styles.phraseHeader}>
                <span className={styles.originalPhrase}>&ldquo;{phrase.original}&rdquo;</span>
                <span className={`${styles.levelBadge} ${
                  phrase.threatLevel === 'critical' ? styles.badgeCrit : styles.badgeMed
                }`}>
                  {phrase.threatLevel}
                </span>
              </div>
              <div className={styles.translationReveal}>
                <span>👉 Real Meaning:</span>
                <p>{phrase.translation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default GfCorner;
