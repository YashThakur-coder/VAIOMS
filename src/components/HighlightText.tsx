import React from 'react';

const HighlightText = ({ text }: { text: React.ReactNode }) => {
  if (typeof text !== 'string') return <>{text}</>;
  
  // Split by word boundary for 'ai', case insensitive
  const parts = text.split(/\b(ai)\b/i);
  
  return (
    <>
      {parts.map((part, i) => 
        part.toLowerCase() === 'ai' 
          ? <span key={i} className="text-ai-cyan">{part}</span>
          : part
      )}
    </>
  );
};

export default HighlightText;
