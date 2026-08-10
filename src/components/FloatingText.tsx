import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingTextProps {
  id: number;
  text: string;
  color?: string;
  onComplete: () => void;
}

export const FloatingText: React.FC<FloatingTextProps> = ({ text, color = 'text-white', onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1, y: 0, scale: 1.5 }}
      animate={{ opacity: 0, y: -50, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`absolute z-50 font-bold text-2xl md:text-4xl pixel-text-shadow pointer-events-none ${color}`}
    >
      {text}
    </motion.div>
  );
};
