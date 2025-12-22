'use client';

import { motion } from 'framer-motion';

interface DonutChartProps {
  yesPercentage: number;
  yesLabel?: string;
  noLabel?: string;
  size?: number;
}

export function DonutChart({
  yesPercentage,
  yesLabel = 'Oui',
  noLabel = 'Non',
  size = 140
}: DonutChartProps) {
  const noPercentage = 100 - yesPercentage;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  const yesOffset = 0;
  const noOffset = (yesPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          {/* No segment */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#f87171"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={0}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: yesOffset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />

          {/* Yes segment */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#16a34a"
            strokeWidth={strokeWidth}
            strokeDasharray={`${(yesPercentage / 100) * circumference} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {yesPercentage}%
          </motion.span>
          <span className="text-xs text-gray-500">{yesLabel}</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-gray-700">{yesLabel}: {yesPercentage}%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <span className="text-gray-700">{noLabel}: {noPercentage}%</span>
        </div>
      </div>
    </div>
  );
}