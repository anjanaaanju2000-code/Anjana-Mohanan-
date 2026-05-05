import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HairStyle } from '../types';

interface SalonCharacterProps {
  length: number;
  color: string;
  style: HairStyle;
}

export const SalonCharacter: React.FC<SalonCharacterProps> = ({ length, color, style }) => {
  // Simple stylized base face
  const faceBase = (
    <g id="face">
      {/* Neck */}
      <path d="M160 300 L240 300 L230 350 L170 350 Z" fill="#F9D4C1" />
      {/* Face Oval */}
      <ellipse cx="200" cy="200" rx="80" ry="100" fill="#F9D4C1" />
      {/* Eyes */}
      <circle cx="170" cy="190" r="5" fill="#333" />
      <circle cx="230" cy="190" r="5" fill="#333" />
      {/* Lips */}
      <path d="M185 240 Q200 250 215 240" fill="none" stroke="#E57373" strokeWidth="2" />
    </g>
  );

  const getHairPath = (style: HairStyle, length: number) => {
    const l = length / 100; // Normalize 0 to 1
    
    switch (style) {
      case 'straight':
        return (
          <motion.path
            d={`M120 180 
                Q120 100 200 100 
                Q280 100 280 180 
                V${200 + l * 200} 
                H120 Z`}
            fill={color}
            transition={{ type: 'spring', stiffness: 100 }}
          />
        );
      case 'wavy':
        return (
          <motion.path
            d={`M120 180 
                Q120 90 200 90 
                Q280 90 280 180 
                C300 230 260 280 280 ${200 + l * 200}
                H120 
                C140 280 100 230 120 180 Z`}
            fill={color}
          />
        );
      case 'bob':
        return (
          <motion.path
            d={`M125 180 
                Q125 100 200 100 
                Q275 100 275 180 
                Q275 ${220 + l * 50} 200 ${230 + l * 50} 
                Q125 ${220 + l * 50} 125 180 Z`}
            fill={color}
          />
        );
      case 'pixie':
        return (
          <motion.path
            d={`M135 180 
                Q135 110 200 110 
                Q265 110 265 180 
                Q265 210 230 210
                Q200 220 170 210
                Q135 210 135 180 Z`}
            fill={color}
          />
        );
      case 'shag':
        return (
           <motion.path
            d={`M120 180 
                Q120 95 200 95 
                Q280 95 280 180 
                L290 ${210 + l * 180}
                L260 ${200 + l * 160}
                L240 ${220 + l * 190}
                L200 ${210 + l * 170}
                L160 ${220 + l * 190}
                L140 ${200 + l * 160}
                L110 ${210 + l * 180} Z`}
            fill={color}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square group">
      {/* Halo Glow */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 bg-yellow-100 rounded-full blur-[80px] -z-10"
      />
      
      <svg 
        viewBox="0 0 400 500" 
        className="w-full h-full drop-shadow-2xl overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <AnimatePresence mode="wait">
          <g key={style}>
             {/* Back hair (behind body) */}
             {style !== 'pixie' && style !== 'bob' && (
                <g opacity="0.8">
                  {getHairPath(style, length)}
                </g>
             )}
             
             {faceBase}
             
             {/* Front hair */}
             {getHairPath(style, length)}

             {/* Bangs / Detail */}
             <path d="M140 160 Q200 130 260 160 Q200 150 140 160" fill={color} opacity="0.6" />
          </g>
        </AnimatePresence>
      </svg>
    </div>
  );
};
