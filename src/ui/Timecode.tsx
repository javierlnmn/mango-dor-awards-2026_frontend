import 'odometer/themes/odometer-theme-default.css';

import { useEffect, useState } from 'react';
import Odometer from 'react-odometerjs';

import { palette, withAlpha } from '@/lib/theme';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const NO_TIME_LEFT: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

interface TimecodeProps {
  targetDate: Date;
}

const Timecode = ({ targetDate }: TimecodeProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(NO_TIME_LEFT);

  useEffect(() => {
    const updateTimeLeft = () => {
      const millisecondsLeft = +targetDate - +new Date();
      setTimeLeft(
        millisecondsLeft > 0
          ? {
            days: Math.floor(millisecondsLeft / (1000 * 60 * 60 * 24)),
            hours: Math.floor((millisecondsLeft / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((millisecondsLeft / 1000 / 60) % 60),
            seconds: Math.floor((millisecondsLeft / 1000) % 60),
          }
          : NO_TIME_LEFT
      );
    };

    updateTimeLeft();
    const intervalId = setInterval(updateTimeLeft, 1000);
    return () => clearInterval(intervalId);
  }, [targetDate]);

  const timeUnits = [
    { label: 'Días', value: timeLeft.days },
    { label: 'Horas', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Seg', value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-wrap items-end justify-end gap-x-8 gap-y-6 md:gap-x-14">
      {timeUnits.map((unit) => (
        <div key={unit.label} className="flex flex-col items-end">
          <div
            className="odometer-fast flex text-5xl font-black leading-none text-white md:text-6xl"
            style={{ textShadow: `0 0 26px ${withAlpha(palette.cyan, 0.45)}` }}
          >
            <Odometer value={Math.floor(unit.value / 10)} format="d" />
            <Odometer value={unit.value % 10} format="d" />
          </div>
          <span className="font-mono-retro mt-4 text-[10px] uppercase tracking-[0.35em] text-cyan-300/60">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Timecode;
