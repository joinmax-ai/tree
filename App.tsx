import React, { useState } from 'react';
import { LightMode, TreeColor, ChristmasState, GreetingResponse } from './types';
import Snow from './components/Snow';
import Tree from './components/Tree';
import MagicCard from './components/MagicCard';
import { generateHolidayGreeting } from './services/geminiService';
import { Settings, Sparkles, Send, CloudSnow, Palette, Lightbulb } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<ChristmasState>({
    lightMode: LightMode.TWINKLE,
    treeColor: TreeColor.TRADITIONAL,
    isSnowing: true,
  });

  const [wishInput, setWishInput] = useState("");
  const [greeting, setGreeting] = useState<GreetingResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showControls, setShowControls] = useState(false);

  const handleGenerateWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishInput.trim()) return;

    setIsGenerating(true);
    // Clear previous greeting to show loader
    setGreeting(null);

    const response = await generateHolidayGreeting(wishInput);
    
    setGreeting(response);
    setIsGenerating(false);
    setWishInput(""); // Clear input
  };

  const toggleLightMode = () => {
    const modes = [LightMode.OFF, LightMode.STATIC, LightMode.TWINKLE];
    const currentIndex = modes.indexOf(state.lightMode);
    setState(prev => ({ ...prev, lightMode: modes[(currentIndex + 1) % modes.length] }));
  };

  const toggleTreeColor = () => {
    const colors = [TreeColor.TRADITIONAL, TreeColor.FROSTED, TreeColor.GOLDEN];
    const currentIndex = colors.indexOf(state.treeColor);
    setState(prev => ({ ...prev, treeColor: colors[(currentIndex + 1) % colors.length] }));
  };

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden text-white font-sans selection:bg-red-500 selection:text-white">
      
      {/* Background Ambience */}
      {state.isSnowing && <Snow />}
      
      {/* Moon/Glow source */}
      <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-100 rounded-full blur-[80px] opacity-20 pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen py-6 px-4">
        
        {/* Header */}
        <header className="text-center space-y-2 mt-4 sm:mt-8">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-green-400 drop-shadow-sm">
            圣诞快乐
          </h1>
          <p className="text-slate-400 text-sm">由 Gemini AI 驱动的魔法体验</p>
        </header>

        {/* Tree Section */}
        <div className="flex-grow flex items-center justify-center w-full py-8">
           <Tree lightMode={state.lightMode} treeColor={state.treeColor} />
        </div>

        {/* Interaction Area - Search/Wish */}
        <div className="w-full max-w-md space-y-4 mb-8">
           <form onSubmit={handleGenerateWish} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-green-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700 shadow-xl">
                 <input 
                    type="text" 
                    value={wishInput}
                    onChange={(e) => setWishInput(e.target.value)}
                    placeholder="输入你喜爱的事物 (例如: '猫咪', '写代码')..."
                    className="flex-grow bg-transparent text-white px-4 py-3 focus:outline-none placeholder-slate-500"
                    disabled={isGenerating}
                 />
                 <button 
                    type="submit"
                    disabled={isGenerating || !wishInput.trim()}
                    className="bg-red-600 hover:bg-red-500 text-white p-3 rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                    {isGenerating ? <Sparkles className="animate-spin" size={20}/> : <Send size={20} />}
                 </button>
              </div>
           </form>
        </div>

        {/* Control Bar (Mobile Sticky / Desktop Bottom) */}
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
           {/* Expandable Controls */}
           <div className={`flex flex-col gap-3 transition-all duration-300 origin-bottom ${showControls ? 'scale-100 opacity-100' : 'scale-0 opacity-0 h-0'}`}>
              
              <button 
                 onClick={toggleLightMode}
                 className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-colors group relative"
                 title="切换灯光"
              >
                 <Lightbulb className={state.lightMode !== LightMode.OFF ? "text-yellow-400" : "text-gray-400"} />
                 <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-black/80 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                   灯光: {state.lightMode}
                 </span>
              </button>

              <button 
                 onClick={toggleTreeColor}
                 className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-colors group relative"
                 title="切换颜色"
              >
                 <Palette className="text-green-400" />
                 <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-black/80 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                   树色: {state.treeColor}
                 </span>
              </button>

              <button 
                 onClick={() => setState(prev => ({...prev, isSnowing: !prev.isSnowing}))}
                 className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-colors group relative"
                 title="切换雪花"
              >
                 <CloudSnow className={state.isSnowing ? "text-blue-200" : "text-gray-500"} />
                 <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-black/80 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                   雪花: {state.isSnowing ? '开启' : '关闭'}
                 </span>
              </button>

           </div>

           {/* Main Toggle Button */}
           <button 
              onClick={() => setShowControls(!showControls)}
              className={`p-4 rounded-full shadow-lg transition-all duration-300 ${showControls ? 'bg-red-600 rotate-90' : 'bg-slate-700 hover:bg-slate-600'}`}
           >
              <Settings className="text-white" />
           </button>
        </div>

      </div>

      {/* Overlay Card for Gemini Result */}
      <MagicCard 
        greeting={greeting} 
        isLoading={isGenerating} 
        onClose={() => setGreeting(null)} 
      />

    </div>
  );
};

export default App;