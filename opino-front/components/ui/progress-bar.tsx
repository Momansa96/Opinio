'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  percentage: number;
  votes: number;
  label: string;
  isWinner?: boolean;
  color?: string;
  delay?: number;
}

export function ProgressBar({
  percentage,
  votes,
  label,
  isWinner = false,
  color = '#16a34a',
  delay = 0
}: ProgressBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className={cn(
        "group p-3 rounded-xl transition-all",
        isWinner
          ? "bg-gradient-to-r from-primary/10 to-green-50 border-2 border-primary/30"
          : "hover:bg-gray-50"
      )}
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          {isWinner && (
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: delay + 0.3, type: "spring", stiffness: 200 }}
              className="text-lg"
            >
              🏆
            </motion.span>
          )}
          <span className={cn(
            "font-medium",
            isWinner ? "text-primary font-semibold" : "text-gray-800"
          )}>
            {label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn(
            "text-sm font-semibold",
            isWinner ? "text-primary" : "text-gray-600"
          )}>
            {percentage}%
          </span>
          <span className="text-xs text-gray-400">
            ({votes} vote{votes > 1 ? 's' : ''})
          </span>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{
            delay: delay + 0.2,
            duration: 0.8,
            ease: "easeOut"
          }}
        />
      </div>
    </motion.div>
  );
}