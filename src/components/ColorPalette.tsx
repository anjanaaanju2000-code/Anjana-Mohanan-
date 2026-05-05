import React from 'react';
import { motion } from 'motion/react';
import { HAIR_COLORS } from '../types';

interface ColorPaletteProps {
  currentColor: string;
  onSelect: (color: string) => void;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({ currentColor, onSelect }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 max-w-sm mx-auto p-6">
      {HAIR_COLORS.map((color) => (
        <motion.button
          key={color.value}
          whileHover={{ scale: 1.2, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onSelect(color.value)}
          className={`w-10 h-10 rounded-full border-2 transition-all ${
            currentColor === color.value ? 'border-slate-800 scale-125' : 'border-transparent'
          }`}
          style={{ backgroundColor: color.value }}
          title={color.name}
        />
      ))}
    </div>
  );
};
