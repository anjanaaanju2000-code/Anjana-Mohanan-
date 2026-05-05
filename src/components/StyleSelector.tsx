import React from 'react';
import { motion } from 'motion/react';
import { HairStyle, SALON_STYLES } from '../types';

interface StyleSelectorProps {
  currentStyle: HairStyle;
  onSelect: (style: HairStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ currentStyle, onSelect }) => {
  return (
    <div className="flex justify-center gap-4 py-4 overflow-x-auto no-scrollbar">
      {SALON_STYLES.map((style) => (
        <motion.button
          key={style}
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(style)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all capitalize whitespace-nowrap ${
            currentStyle === style 
              ? 'bg-slate-800 text-white shadow-lg' 
              : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
          }`}
        >
          {style}
        </motion.button>
      ))}
    </div>
  );
};
