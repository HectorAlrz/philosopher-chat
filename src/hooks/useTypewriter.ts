import { useState, useEffect, useRef } from 'react';

function useTypewriter(text: string, speed: number = 50) {
    const [displayedText, setDisplayedText] = useState('');
    const index = useRef(0);
    const timeoutRef = useRef<number | null>(null);
  
    useEffect(() => {
        setDisplayedText('');
        index.current = 0;
    
        const typeNext = () => {
          const nextChar = text.charAt(index.current);
          setDisplayedText(prev => prev + nextChar);
          index.current++;
    
          if (index.current < text.length) {
            timeoutRef.current = window.setTimeout(typeNext, speed);
          }
        };
    
        timeoutRef.current = window.setTimeout(typeNext, speed);
    
        return () => {
          if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
      }, [text, speed]);
  
    return displayedText;
}

export default useTypewriter;

