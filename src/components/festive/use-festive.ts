import { useCallback, useEffect, useState } from 'react';

// Festive decorations switch on by themselves from 1 December and off after
// 6 January, every year. No edit or redeploy needed.
export const isFestiveSeason = (now = new Date()) => {
  const month = now.getMonth(); // 0 = January, 11 = December
  return month === 11 || (month === 0 && now.getDate() <= 6);
};

// New Year's Eve and New Year's Day (the visitor's own local date): fireworks
// replace the snow and the greeting strip says Happy New Year.
export const isNewYearCelebration = (now = new Date()) => {
  const month = now.getMonth();
  const day = now.getDate();
  return (month === 11 && day === 31) || (month === 0 && day === 1);
};

const MOTION_KEY = 'cht-festive-motion';
const CHANGE_EVENT = 'cht:festive-motion';

const readMotion = () => {
  try {
    return localStorage.getItem(MOTION_KEY) !== 'off';
  } catch {
    return true;
  }
};

/** Whether the season is active, and the visitor's own on/off choice for moving effects. */
export const useFestive = () => {
  const [active] = useState(() => isFestiveSeason());
  const [newYear] = useState(() => isNewYearCelebration());
  const [motion, setMotionState] = useState(readMotion);

  useEffect(() => {
    const sync = () => setMotionState(readMotion());
    window.addEventListener(CHANGE_EVENT, sync);
    return () => window.removeEventListener(CHANGE_EVENT, sync);
  }, []);

  useEffect(() => {
    // Lets CSS pause every festive animation (e.g. the twinkling lights) at once
    document.documentElement.dataset.festiveMotion = motion ? 'on' : 'off';
  }, [motion]);

  const setMotion = useCallback((on: boolean) => {
    try {
      localStorage.setItem(MOTION_KEY, on ? 'on' : 'off');
    } catch {
      // Storage blocked: the choice still applies for this page view
    }
    setMotionState(on);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { active, newYear, motion, setMotion };
};
