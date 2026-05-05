import React from 'react';
import { Scissors, Droplets, Sparkles, RotateCcw, Camera } from 'lucide-react';
import { motion } from 'motion/react';

interface ToolBarProps {
  onCut: () => void;
  onReset: () => void;
  onSave: () => void;
}

export const ToolBar: React.FC<ToolBarProps> = ({ onCut, onReset, onSave }) => {
  return (
    <div className="flex flex-col gap-4 fixed right-6 top-1/2 -translate-y-1/2 z-20">
      <ToolButton 
        icon={<Scissors className="w-6 h-6 text-slate-700" />} 
        label="Trim" 
        onClick={onCut} 
        color="bg-slate-100"
      />
      <ToolButton 
        icon={<Droplets className="w-6 h-6 text-blue-500" />} 
        label="Wash" 
        onClick={onReset} 
        color="bg-blue-50"
      />
      <ToolButton 
        icon={<Sparkles className="w-6 h-6 text-amber-500" />} 
        label="Styles" 
        onClick={() => {}} 
        color="bg-amber-50"
      />
      <div className="h-px w-full bg-slate-200 my-2" />
      <ToolButton 
        icon={<RotateCcw className="w-6 h-6 text-rose-500" />} 
        label="Reset" 
        onClick={onReset} 
        color="bg-rose-50"
      />
      <ToolButton 
        icon={<Camera className="w-6 h-6 text-emerald-500" />} 
        label="Snap" 
        onClick={onSave} 
        color="bg-emerald-50"
      />
    </div>
  );
};

const ToolButton = ({ 
  icon, 
  label, 
  onClick, 
  color 
}: { 
  icon: React.ReactNode; 
  label: string; 
  onClick: () => void;
  color: string;
}) => (
  <motion.button
    whileHover={{ x: -10 }}
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`group relative flex items-center gap-3 ${color} p-3 rounded-xl shadow-sm border border-black/5 transition-all`}
  >
    <div className="z-10">{icon}</div>
    <span className="absolute right-full mr-4 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest font-bold">
      {label}
    </span>
  </motion.button>
);
