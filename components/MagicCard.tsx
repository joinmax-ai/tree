import React from 'react';
import { GreetingResponse } from '../types';
import { Sparkles, X } from 'lucide-react';

interface MagicCardProps {
  greeting: GreetingResponse | null;
  onClose: () => void;
  isLoading: boolean;
}

const MagicCard: React.FC<MagicCardProps> = ({ greeting, onClose, isLoading }) => {
  if (!greeting && !isLoading) return null;

  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm px-4">
      <div className="relative bg-white/90 backdrop-blur-md rounded-xl p-6 shadow-2xl border-2 border-yellow-400 transform transition-all duration-500 scale-100">
        
        {/* Decorative elements */}
        <div className="absolute -top-4 -right-4 text-yellow-500 animate-bounce">
          <Sparkles size={32} fill="currentColor" />
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
             <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
             <p className="text-red-600 font-serif font-bold animate-pulse">正在连线北极 AI...</p>
          </div>
        ) : (
          <>
            <button 
              onClick={onClose}
              className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold text-red-600 font-serif">来自魔法的祝福</h3>
              <p className="text-lg text-gray-800 italic font-serif leading-relaxed">
                "{greeting?.message}"
              </p>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 uppercase tracking-widest">来自</p>
                <p className="text-green-700 font-bold">{greeting?.sender}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MagicCard;