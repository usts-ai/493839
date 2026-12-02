import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type Props = {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
};

const ProgressRing: React.FC<Props> = ({
  value,
  size = 140,
  stroke = 10,
  label = 'Progression',
}) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const progress = Math.min(100, Math.max(0, value));
    setOffset(circumference - (progress / 100) * circumference);
  }, [value, circumference]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00C9FF" />
            <stop offset="100%" stopColor="#92FE9D" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          className="font-[Syne] text-3xl font-bold text-white"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          {value}%
        </motion.span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">
          {label}
        </span>
      </div>
    </div>
  );
};

export default ProgressRing;
