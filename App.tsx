
import React, { useState } from 'react';
import { Settings, Calculator, BookOpen, MessageSquare, Menu, X } from 'lucide-react';
import Header from './components/Header';
import MotorCalculator from './components/MotorCalculator';
import RewindingGuide from './components/RewindingGuide';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calc' | 'guide' | 'ai'>('calc');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'calc':
        return <MotorCalculator />;
      case 'guide':
        return <RewindingGuide />;
      case 'ai':
        return <AIChat />;
      default:
        return <MotorCalculator />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      {/* Mobile Navigation */}
      <div className="md:hidden flex justify-around bg-white border-b py-2 px-4 sticky top-16 z-40 shadow-sm">
        <button 
          onClick={() => setActiveTab('calc')}
          className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'calc' ? 'text-blue-600 bg-blue-50' : 'text-slate-500'}`}
        >
          <Calculator size={20} />
          <span className="text-[10px] mt-1 font-bold">ካልኩሌተር</span>
        </button>
        <button 
          onClick={() => setActiveTab('guide')}
          className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'guide' ? 'text-blue-600 bg-blue-50' : 'text-slate-500'}`}
        >
          <BookOpen size={20} />
          <span className="text-[10px] mt-1 font-bold">መመሪያ</span>
        </button>
        <button 
          onClick={() => setActiveTab('ai')}
          className={`flex flex-col items-center p-2 rounded-lg ${activeTab === 'ai' ? 'text-blue-600 bg-blue-50' : 'text-slate-500'}`}
        >
          <MessageSquare size={20} />
          <span className="text-[10px] mt-1 font-bold">AI ረዳት</span>
        </button>
      </div>

      <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl pb-24">
        {renderContent()}
      </main>

      {/* Desktop Navigation (Floating Bottom or Sidebar Style) */}
      <div className="hidden md:flex fixed bottom-8 left-1/2 -translate-x-1/2 bg-white shadow-2xl rounded-full border border-slate-200 p-2 gap-2 z-50">
        <button 
          onClick={() => setActiveTab('calc')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${activeTab === 'calc' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Calculator size={20} />
          <span className="font-semibold">ካልኩሌተር</span>
        </button>
        <button 
          onClick={() => setActiveTab('guide')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${activeTab === 'guide' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <BookOpen size={20} />
          <span className="font-semibold">የሪዋይንዲንግ መመሪያ</span>
        </button>
        <button 
          onClick={() => setActiveTab('ai')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${activeTab === 'ai' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <MessageSquare size={20} />
          <span className="font-semibold">AI ባለሙያ</span>
        </button>
      </div>
    </div>
  );
};

export default App;
