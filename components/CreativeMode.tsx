import React, { useState } from 'react';
import { PenTool, Save, Send } from 'lucide-react';
import { INITIAL_ANIMALS } from '../constants';

const CreativeMode: React.FC = () => {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState<string[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  const analyzeText = () => {
    const found: string[] = [];
    const allAnimalNames = INITIAL_ANIMALS.map(a => a.name);
    
    // Simple check if animals exist in the user's text
    allAnimalNames.forEach(animal => {
      if (text.includes(animal)) {
        found.push(animal);
      }
    });
    setAnalysis(found);
    setIsSaved(true);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-purple-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-purple-800 mb-2 flex items-center justify-center gap-3">
          <PenTool className="w-8 h-8" />
          הפוסטר המסתורי שלי
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          עכשיו תורכם! כתבו פסקה קצרה (הזמנה ליומולדת, תיאור טיול או מכתב לחבר) והחביאו בתוכה לפחות 5 חיות.
          <br/>
          <span className="text-sm italic text-gray-500">דוגמה: "אני אילתח (אייל) להגיע לענבל (ענב/ענפה)..."</span>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <textarea
            className="w-full h-64 p-4 border-2 border-purple-200 rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-400 outline-none resize-none font-hand text-xl bg-purple-50"
            placeholder="התחילו לכתוב כאן..."
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setIsSaved(false);
            }}
          />
          <button
            onClick={analyzeText}
            className="mt-4 w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2"
          >
            <Send size={18} />
            בדוק וסיים
          </button>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Save size={20} className="text-gray-600" />
            ניתוח הטקסט שלך
          </h3>
          
          {isSaved ? (
            <div>
              <p className="mb-4">
                מצאנו <span className="font-bold text-purple-600 text-2xl">{analysis.length}</span> חיות בטקסט שלך!
              </p>
              {analysis.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {analysis.map((animal, i) => (
                    <span key={i} className="bg-white px-3 py-1 rounded-full border border-purple-200 text-purple-700 shadow-sm">
                      {animal}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">עדיין לא זיהינו חיות מהרשימה שלנו. נסו להשתמש בשמות כמו דב, אריה, דרור...</p>
              )}
              
              {analysis.length >= 5 && (
                <div className="mt-6 p-4 bg-green-100 text-green-800 rounded-lg text-center animate-bounce">
                  🏆 כל הכבוד! עמדת באתגר היצירה!
                </div>
              )}
            </div>
          ) : (
            <div className="text-gray-400 flex flex-col items-center justify-center h-full">
              <span className="text-4xl mb-2">📝</span>
              <p>לחצו על "בדוק וסיים" כדי לראות את התוצאות</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreativeMode;