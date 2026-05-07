import React, { useState, useEffect } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  const [glitchText, setGlitchText] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________";

  useEffect(() => {
    let interval: any;
    
    const triggerGlitch = () => {
      let iterations = 0;
      interval = setInterval(() => {
        setGlitchText(prev => 
          prev.split('')
            .map((char, index) => {
              if (index < iterations) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );
        
        if (iterations >= text.length) clearInterval(interval);
        iterations += 1 / 3;
      }, 30);
    };

    triggerGlitch();
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className={`${className} font-mono uppercase`}>
      {glitchText}
    </span>
  );
}
