import React, { useState, useEffect } from 'react';
import TextHighlighter from './components/TextHighlighter';
import ControlPanel from './components/ControlPanel';
import CreativeMode from './components/CreativeMode';
import { Animal, Difficulty } from './types';
import { GAME_LEVELS } from './constants';
import { BookOpen, Search, PenTool, Clock, Award, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const App: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<'game' | 'creative'>('game');
  
  // Level State
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const currentLevel = GAME_LEVELS[currentLevelIndex];
  
  const [animals, setAnimals] = useState<Animal[]>(currentLevel.animals);
  const [foundAnimals, setFoundAnimals] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty | 'ALL'>('ALL');
  const [timeLeft, setTimeLeft] = useState(60); 
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  // Update animals and reset progress when level changes
  useEffect(() => {
    setAnimals(currentLevel.animals);
    setFoundAnimals([]);
    setDifficulty('ALL');
    setTimeLeft(60);
    setIsTimerActive(false);
  }, [currentLevelIndex]);

  useEffect(() => {
    let interval: number;
    if (isTimerActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft]);

  const handleAnimalFound = (name: string) => {
    // Normalize input
    const cleanName = name.trim();
    
    // Check if valid animal in CURRENT LEVEL
    const animal = animals.find(a => a.name === cleanName);
    
    if (!animal) {
      showMessage("זו לא חיה מהרשימה של שלב זה, נסו שוב!", 'error');
      return;
    }

    if (foundAnimals.includes(cleanName)) {
      showMessage("כבר מצאתם את החיה הזו!", 'error');
      return;
    }

    // Success
    setFoundAnimals(prev => [...prev, cleanName]);
    showMessage(`כל הכבוד! מצאתם את: ${cleanName}`, 'success');
  };

  const showMessage = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const toggleTimer = () => {
    setIsTimerActive(!isTimerActive);
    if (timeLeft === 0) setTimeLeft(60);
  };

  const nextLevel = () => {
    if (currentLevelIndex < GAME_LEVELS.length - 1) {
      setCurrentLevelIndex(prev => prev + 1);
    }
  };

  const prevLevel = () => {
    if (currentLevelIndex > 0) {
      setCurrentLevelIndex(prev => prev - 1);
    }
  };

  const isLevelCompleted = foundAnimals.length === animals.length;

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Search size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight">בלשים בטקסט</h1>
              <p className="text-xs text-gray-500">תעלומת החיות המסתתרות</p>
            </div>
          </div>
          
          <div className="flex gap-4">
             <button
              onClick={() => setCurrentStage('game')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition ${
                currentStage === 'game' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BookOpen size={18} />
              הפעילות
            </button>
            <button
              onClick={() => setCurrentStage('creative')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition ${
                currentStage === 'creative' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <PenTool size={18} />
              יצירה אישית
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 p-4 md:p-8">
        {currentStage === 'game' ? (
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-6 h-full">
            
            {/* Left Panel - Text (Takes up more space) */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              
              {/* Level Selector Bar */}
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center">
                <button 
                  onClick={prevLevel}
                  disabled={currentLevelIndex === 0}
                  className={`p-2 rounded-full flex items-center gap-1 font-bold ${currentLevelIndex === 0 ? 'text-gray-300' : 'text-blue-600 hover:bg-blue-50'}`}
                >
                  <ChevronRight size={20} /> הקודם
                </button>

                <div className="text-center">
                  <h2 className="text-xl font-black text-slate-800">{currentLevel.title}</h2>
                  <p className="text-sm text-slate-500">{currentLevel.subtitle}</p>
                </div>

                <button 
                   onClick={nextLevel}
                   disabled={currentLevelIndex === GAME_LEVELS.length - 1}
                   className={`p-2 rounded-full flex items-center gap-1 font-bold ${currentLevelIndex === GAME_LEVELS.length - 1 ? 'text-gray-300' : 'text-blue-600 hover:bg-blue-50'}`}
                >
                  הבא <ChevronLeft size={20} />
                </button>
              </div>

              {/* Stats Bar */}
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center flex-wrap gap-4">
                 <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg">
                      <Award className="text-yellow-600" size={20} />
                      <span className="font-bold">{foundAnimals.length} / {animals.length}</span>
                    </div>
                    {isLevelCompleted && (
                      <span className="text-sm font-bold text-green-600 animate-pulse flex items-center gap-1">
                        <Star size={16} fill="currentColor" />
                        סיימת את השלב! עבור לשלב הבא
                      </span>
                    )}
                 </div>

                 {/* Timer Control */}
                 <div className="flex items-center gap-2">
                    <span className={`text-2xl font-mono font-bold ${timeLeft < 10 ? 'text-red-500' : 'text-slate-700'}`}>
                      00:{timeLeft.toString().padStart(2, '0')}
                    </span>
                    <button 
                      onClick={toggleTimer}
                      className={`p-2 rounded-full transition ${isTimerActive ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}
                      title={isTimerActive ? "עצור טיימר" : "הפעל טיימר"}
                    >
                      <Clock size={20} />
                    </button>
                 </div>
              </div>

              {/* Toast Message */}
              {message && (
                <div className={`p-3 rounded-lg text-center font-bold animate-fadeIn ${
                  message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {message.text}
                </div>
              )}

              {/* Dynamic Text Content */}
              <TextHighlighter content={currentLevel.content} foundAnimals={foundAnimals} />
              
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm text-blue-800">
                <span className="font-bold">טיפ:</span> {currentLevel.id === 5 ? 'זהו השלב הקשה ביותר! השתמשו ברמזים במידת הצורך.' : 'חפשו היטב, אם סיימתם, עברו לשלב הבא באמצעות החצים למעלה.'}
              </div>
            </div>

            {/* Right Panel - Controls */}
            <div className="lg:col-span-4 h-full">
              <ControlPanel 
                animals={animals}
                foundAnimals={foundAnimals}
                onAnimalFound={handleAnimalFound}
                currentDifficulty={difficulty}
                setDifficulty={setDifficulty}
              />
            </div>

          </div>
        ) : (
          <CreativeMode />
        )}
      </main>
    </div>
  );
};

export default App;