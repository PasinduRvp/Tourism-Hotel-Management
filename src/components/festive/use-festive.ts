import { useCallback, useEffect, useState } from 'react';

// Festive decorations switch on by themselves from 1 December and off after
// 6 January, every year. No edit or redeploy needed.
export const isFestiveSeason = (now = new Date()) => {
  const month = now.getMonth(); // 0 = January, 11 = December
  return month === 11 || (month === 0 && now.getDate() <= 6);
};

// From New Year's Eve to 6 January (the visitor's own local date) the greeting
// strip says only Happy New Year. Before that it also wishes Merry Christmas.
export const isNewYearGreeting = (now = new Date()) => {
  const month = now.getMonth();
  const day = now.getDate();
  return (month === 11 && day === 31) || (month === 0 && day <= 6);
};

// Santa flies from 1 to 26 December, both days included.
export const isSantaSeason = (now = new Date()) => now.getMonth() === 11 && now.getDate() <= 26;

// Fireworks replace the snow from 26 December to 2 January, both days included.
export const isFireworksSeason = (now = new Date()) => {
  const month = now.getMonth();
  const day = now.getDate();
  return (month === 11 && day >= 26) || (month === 0 && day <= 2);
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
  // Re-checked while the page is open, so a page left open past midnight
  // changes too, without a refresh. Re-renders only when the day changes.
  const [today, setToday] = useState(() => new Date().toDateString());
  const [motion, setMotionState] = useState(readMotion);

  useEffect(() => {
    const timer = window.setInterval(() => setToday(new Date().toDateString()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sync = () => setMotionState(readMotion());
    window.addEventListener(CHANGE_EVENT, sync);
    return () => window.removeEventListener(CHANGE_EVENT, sync);
  }, []);

  const setMotion = useCallback((on: boolean) => {
    try {
      localStorage.setItem(MOTION_KEY, on ? 'on' : 'off');
    } catch {
      // Storage blocked: the choice still applies for this page view
    }
    setMotionState(on);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const day = new Date(today);
  return {
    active: isFestiveSeason(day),
    fireworks: isFireworksSeason(day),
    santa: isSantaSeason(day),
    motion,
    setMotion,
  };
};
