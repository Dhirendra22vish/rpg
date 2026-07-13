'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import styles from './VinylPlayer.module.css';

// Synth Asoka Theme (San Sanana) Melody Notes (Freq, Duration in ms)
const MELODY = [
  { note: 440.00, dur: 200 }, // A4 - San
  { note: 493.88, dur: 200 }, // B4 - sa
  { note: 554.37, dur: 200 }, // C#5 - na
  { note: 587.33, dur: 200 }, // D5 - na
  { note: 554.37, dur: 200 }, // C#5 - na
  { note: 493.88, dur: 450 }, // B4 - na
  { note: 0, dur: 150 },      // pause
  
  { note: 440.00, dur: 200 }, // A4 - san
  { note: 493.88, dur: 200 }, // B4 - sa
  { note: 554.37, dur: 200 }, // C#5 - na
  { note: 587.33, dur: 200 }, // D5 - na
  { note: 554.37, dur: 200 }, // C#5 - na
  { note: 493.88, dur: 450 }, // B4 - na
  { note: 0, dur: 150 },      // pause
  
  { note: 440.00, dur: 250 }, // A4 - Jaa
  { note: 493.88, dur: 250 }, // B4 - jaa
  { note: 554.37, dur: 250 }, // C#5 - re
  { note: 587.33, dur: 250 }, // D5 - o
  { note: 659.25, dur: 350 }, // E5 - pa
  { note: 587.33, dur: 350 }, // D5 - van
  { note: 554.37, dur: 400 }, // C#5
  { note: 493.88, dur: 700 }, // B4
  { note: 0, dur: 1200 }      // pause before loop
];

interface VinylPlayerProps {
  songUrl: string;
  friendName: string;
  autoPlay?: boolean;
}

export const VinylPlayer: React.FC<VinylPlayerProps> = ({ songUrl, friendName, autoPlay = true }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [useSynth, setUseSynth] = useState(false);
  const [trackName, setTrackName] = useState("Checking for song.mp3...");
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isSynthPlayingRef = useRef(false);

  const volumeRef = useRef(volume);

  // Sync volume ref
  useEffect(() => {
    volumeRef.current = volume;
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Synth Play/Stop Logic defined before useEffect hook
  const stopSynth = useCallback(() => {
    isSynthPlayingRef.current = false;
    if (synthIntervalRef.current) {
      clearTimeout(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  }, []);

  const startSynth = useCallback(() => {
    if (isSynthPlayingRef.current) return;
    
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    isSynthPlayingRef.current = true;
    let noteIndex = 0;

    const playNextNote = () => {
      if (!isSynthPlayingRef.current) return;
      const noteData = MELODY[noteIndex];
      
      if (noteData.note > 0) {
        // Create nodes
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        // Triangle wave gives a warm retro chiptune sound
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(noteData.note, ctx.currentTime);
        
        // Volume envelope (prevent clicks and decay nicely)
        gain.gain.setValueAtTime(volumeRef.current * 0.4, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (noteData.dur / 1000) - 0.02);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + (noteData.dur / 1000));
      }

      // Schedule next note
      synthIntervalRef.current = setTimeout(() => {
        noteIndex = (noteIndex + 1) % MELODY.length;
        playNextNote();
      }, noteData.dur);
    };

    playNextNote();
  }, []);

  // Try to test if the song.mp3 exists
  useEffect(() => {
    const audio = new Audio(songUrl);
    audioRef.current = audio;
    audio.volume = volumeRef.current;

    // Check if the MP3 is loadable
    const checkAudio = async () => {
      let isSynth = false;
      try {
        const response = await fetch(songUrl, { method: 'HEAD' });
        if (response.ok) {
          setTrackName(`🎵 Happy Birthday Music`);
          setUseSynth(false);
          isSynth = false;
        } else {
          throw new Error('Not found');
        }
      } catch {
        setTrackName(`🎹 Birthday Synth Melody`);
        setUseSynth(true);
        isSynth = true;
      }

      if (autoPlay) {
        setIsPlaying(true);
        if (isSynth) {
          startSynth();
        } else {
          audio.play().catch((err) => {
            console.error("AutoPlay failed, user interaction may be required:", err);
            setIsPlaying(false);
          });
        }
      }
    };

    checkAudio();

    return () => {
      audio.pause();
      stopSynth();
    };
  }, [songUrl, autoPlay, startSynth, stopSynth]);

  // Play Pause Toggle
  const togglePlay = () => {
    if (isPlaying) {
      // Pause
      if (useSynth) {
        stopSynth();
      } else if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      // Play
      if (useSynth) {
        startSynth();
      } else if (audioRef.current) {
        audioRef.current.play().catch((err) => {
          console.error("Audio play failed, falling back to synth:", err);
          setUseSynth(true);
          startSynth();
        });
      }
      setIsPlaying(true);
    }
  };

  return (
    <div className={styles.playerContainer}>
      <div className={styles.vinylWrapper}>
        <div className={`${styles.vinyl} ${isPlaying ? styles.spinning : ''}`}>
          <div className={styles.vinylCenter}>
            <div className={styles.vinylLabel}>
              <span className={styles.labelTitle}>HB {friendName}</span>
            </div>
          </div>
        </div>
        <div className={`${styles.tonearm} ${isPlaying ? styles.tonearmActive : ''}`} />
      </div>

      <div className={styles.controls}>
        <div className={styles.trackInfo}>
          <span className={styles.trackTitle}>{trackName}</span>
          {useSynth && (
            <span className={styles.synthTip}>
              Tip: Drop <code>song.mp3</code> in public folder to play your own song!
            </span>
          )}
        </div>
        
        <div className={styles.buttonRow}>
          <button onClick={togglePlay} className={styles.playButton} aria-label={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>

          <div className={styles.volumeContainer}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className={styles.volumeIcon}>
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className={styles.volumeSlider}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default VinylPlayer;
