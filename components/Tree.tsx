import React from 'react';
import { LightMode, TreeColor } from '../types';

interface TreeProps {
  lightMode: LightMode;
  treeColor: TreeColor;
}

const Tree: React.FC<TreeProps> = ({ lightMode, treeColor }) => {
  
  const getTreeFill = (layer: number) => {
    if (treeColor === TreeColor.FROSTED) {
      return ['#AEC6CF', '#8DA9B8', '#6D8C9C'][layer];
    }
    if (treeColor === TreeColor.GOLDEN) {
      return ['#FFD700', '#DAA520', '#B8860B'][layer];
    }
    // Traditional
    return ['#2F855A', '#276749', '#22543D'][layer];
  };

  const getLightClass = (index: number) => {
    if (lightMode === LightMode.OFF) return 'opacity-30';
    if (lightMode === LightMode.TWINKLE) {
      // Stagger animations based on index even/odd or mod 3
      return index % 2 === 0 ? 'animate-twinkle' : 'animate-twinkle delay-700';
    }
    return 'opacity-100'; // Static
  };

  const lights = [
    { cx: 50, cy: 30, color: "#FF0000" },
    { cx: 35, cy: 50, color: "#FFFF00" },
    { cx: 65, cy: 50, color: "#0000FF" },
    { cx: 50, cy: 60, color: "#FF00FF" },
    { cx: 25, cy: 70, color: "#00FFFF" },
    { cx: 75, cy: 70, color: "#FFA500" },
    { cx: 50, cy: 80, color: "#FFFFFF" },
    { cx: 30, cy: 90, color: "#FFC0CB" },
    { cx: 70, cy: 90, color: "#00FF00" },
  ];

  return (
    <div className="relative w-64 h-96 sm:w-80 sm:h-[30rem] mx-auto filter drop-shadow-2xl">
      <svg
        viewBox="0 0 100 120"
        className="w-full h-full overflow-visible animate-sway"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* Trunk */}
        <rect x="42" y="100" width="16" height="20" fill="#4A3728" rx="2" />

        {/* Tree Layers (Bottom to Top) */}
        {/* Layer 3 (Bottom) */}
        <path d="M10,100 L90,100 L50,60 Z" fill={getTreeFill(2)} />
        {/* Layer 2 (Middle) */}
        <path d="M20,75 L80,75 L50,40 Z" fill={getTreeFill(1)} />
        {/* Layer 1 (Top) */}
        <path d="M30,50 L70,50 L50,15 Z" fill={getTreeFill(0)} />

        {/* Star */}
        <g transform="translate(50, 15)">
          <path
            d="M0,-8 L2,-2 L8,-2 L3,2 L5,8 L0,5 L-5,8 L-3,2 L-8,-2 L-2,-2 Z"
            fill="#FFD700"
            className={lightMode !== LightMode.OFF ? "animate-pulse" : ""}
          />
        </g>

        {/* Lights/Ornaments */}
        {lights.map((light, i) => (
          <circle
            key={i}
            cx={light.cx}
            cy={light.cy}
            r="2.5"
            fill={light.color}
            className={`transition-opacity duration-500 ${getLightClass(i)}`}
            style={{ filter: lightMode !== LightMode.OFF ? `drop-shadow(0 0 4px ${light.color})` : 'none' }}
          />
        ))}
      </svg>
      
      {/* Floor glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 w-40 h-10 bg-black/40 blur-xl rounded-full -z-10" />
    </div>
  );
};

export default Tree;