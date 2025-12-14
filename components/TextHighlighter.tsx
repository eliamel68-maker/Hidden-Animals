import React, { useMemo } from 'react';

interface TextHighlighterProps {
  content: string;
  foundAnimals: string[];
}

const TextHighlighter: React.FC<TextHighlighterProps> = ({ content, foundAnimals }) => {
  // Memoize the content rendering to prevent unnecessary recalculations
  const renderedContent = useMemo(() => {
    // We split by newlines to preserve paragraph structure
    const lines = content.split('\n');

    return lines.map((line, lineIndex) => {
      // If line is empty, render a small spacer instead of a full break to keep things tight
      if (!line.trim()) return <div key={lineIndex} className="h-2"></div>;

      // We need to tokenize the line to find matches.
      let parts: { text: string; isFound: boolean }[] = [{ text: line, isFound: false }];

      foundAnimals.forEach((animal) => {
        const newParts: typeof parts = [];
        parts.forEach((part) => {
          if (part.isFound) {
            newParts.push(part);
            return;
          }

          const split = part.text.split(animal);
          
          split.forEach((subPart, i) => {
            if (subPart) newParts.push({ text: subPart, isFound: false });
            if (i < split.length - 1) {
              newParts.push({ text: animal, isFound: true });
            }
          });
        });
        parts = newParts;
      });

      return (
        <p key={lineIndex} className="mb-1 leading-snug text-xl text-slate-800 font-medium">
          {parts.map((part, i) => (
            part.isFound ? (
              <span key={i} className="highlight-found shadow-sm border-b-2 border-yellow-500">
                {part.text}
              </span>
            ) : (
              <span key={i}>{part.text}</span>
            )
          ))}
        </p>
      );
    });
  }, [content, foundAnimals]);

  return (
    <div className="bg-white p-10 rounded-xl shadow-lg border border-gray-200 font-assistant relative overflow-hidden min-h-[400px]">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
      <div className="absolute -right-6 -top-6 text-gray-100 transform rotate-12 pointer-events-none">
        <svg width="150" height="150" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
      </div>
      <div className="relative z-10">
        {renderedContent}
      </div>
    </div>
  );
};

export default TextHighlighter;