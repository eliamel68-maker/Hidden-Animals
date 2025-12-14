import React, { useState } from 'react';
import { Animal, Difficulty, HEBREW_DIFFICULTY_LABELS } from '../types';
import { HINTS_CARDS } from '../constants';
import { Search, Lightbulb, Trophy, CheckCircle, HelpCircle } from 'lucide-react';

interface ControlPanelProps {
  animals: Animal[];
  onAnimalFound: (name: string) => void;
  foundAnimals: string[];
  currentDifficulty: Difficulty | 'ALL';
  setDifficulty: (diff: Difficulty | 'ALL') => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  animals,
  onAnimalFound,
  foundAnimals,
  currentDifficulty,
  setDifficulty,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [showHints, setShowHints] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onAnimalFound(inputVal.trim());
      setInputVal('');
    }
  };

  const filteredAnimals = animals.filter(a => 
    currentDifficulty === 'ALL' || a.difficulty === currentDifficulty
  );

  const foundCount = filteredAnimals.filter(a => foundAnimals.includes(a.name)).length;
  const totalCount = filteredAnimals.length;
  const progress = Math.round((foundCount / totalCount) * 100) || 0;

  return (
    <div className="bg-slate-50 p-6 rounded-xl shadow-md border border-slate-200 h-full flex flex-col">
      {/* Search Input */}
      <div className="mb-6">
        <label className="block text-slate-700 font-bold mb-2 flex items-center gap-2">
          <Search size={20} className="text-blue-600" />
          מצאתם חיה? הקלידו כאן:
        </label>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none bg-white text-slate-900 placeholder-gray-400"
            placeholder="למשל: דב..."
            autoFocus
          />
          <button 
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            בדוק
          </button>
        </form>
      </div>

      {/* Level Selector */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
           <Trophy size={18} className="text-yellow-600" />
           רמת קושי
        </h3>
        <div className="flex flex-wrap gap-2">
           <button 
            onClick={() => setDifficulty('ALL')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${currentDifficulty === 'ALL' ? 'bg-slate-800 text-white' : 'bg-white border hover:bg-slate-100'}`}
          >
            הכל
          </button>
          {Object.values(Difficulty).map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficulty(diff)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition ${currentDifficulty === diff ? 'bg-blue-600 text-white' : 'bg-white border hover:bg-blue-50'}`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-slate-600 mb-1">
          <span>התקדמות ברמה זו:</span>
          <span className="font-bold">{foundCount} / {totalCount}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-green-500 h-2.5 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* List of Animals to Find (Checklist) */}
      <div className="flex-1 overflow-y-auto mb-4 custom-scrollbar">
        <h4 className="font-bold text-slate-700 mb-2">רשימת החיות:</h4>
        <div className="grid grid-cols-2 gap-2">
          {filteredAnimals.map((animal) => {
            const isFound = foundAnimals.includes(animal.name);
            return (
              <div 
                key={animal.name}
                className={`p-2 rounded border flex items-center justify-between transition ${
                  isFound ? 'bg-green-100 border-green-300' : 'bg-white border-gray-200'
                }`}
              >
                <span className={isFound ? 'text-green-800 font-bold' : 'text-gray-500'}>
                  {animal.name}
                </span>
                {isFound && <CheckCircle size={16} className="text-green-600" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Hints Toggle */}
      <div className="mt-auto">
        <button
          onClick={() => setShowHints(!showHints)}
          className="w-full flex items-center justify-center gap-2 py-2 bg-amber-100 text-amber-800 rounded-lg hover:bg-amber-200 transition font-medium border border-amber-300"
        >
          <Lightbulb size={18} />
          {showHints ? 'הסתר רמזים' : 'צריך רמז?'}
        </button>

        {showHints && (
          <div className="mt-4 space-y-2 animate-fadeIn bg-white p-3 rounded-lg border border-amber-200 max-h-48 overflow-y-auto">
            {HINTS_CARDS.map((hint, idx) => (
              <div key={idx} className="bg-amber-50 p-3 rounded border border-amber-100 text-sm">
                <div className="font-bold text-amber-900 mb-1 flex items-center gap-1">
                  <HelpCircle size={14} /> {hint.title}
                </div>
                <div className="text-amber-800 leading-snug">{hint.content}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;