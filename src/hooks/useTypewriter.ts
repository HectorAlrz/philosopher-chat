import { useState, useEffect, useRef, useCallback } from 'react';

interface UseTypewriterReturn {
  displayedText: string;
  appendChunk: (chunk: string) => void;
  isTyping: boolean;
  reset: () => void;
}

function useTypewriter(speed: number = 50): UseTypewriterReturn {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const index = useRef(0);
  const pendingChunk = useRef(''); // Buffer for current chunk
  const timeoutRef = useRef<number | null>(null);

  const appendChunk = useCallback((chunk: string) => {
    if (!chunk.trim()) return;
    pendingChunk.current += chunk;
    if (!isTyping) {
      setIsTyping(true);
      typeNext();
    }
  }, [isTyping]);

  const typeNext = () => {
    if (index.current < pendingChunk.current.length) {
      const nextChar = pendingChunk.current.charAt(index.current);
      setDisplayedText(prev => prev + nextChar);
      index.current++;

      timeoutRef.current = window.setTimeout(typeNext, speed);
    } else {
      // Chunk done
      index.current = 0;
      pendingChunk.current = '';
      setIsTyping(false);
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [speed]);

  const reset = useCallback(() => {
    setDisplayedText('');
    setIsTyping(false);
    index.current = 0;
    pendingChunk.current = '';
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  return { displayedText, appendChunk, isTyping, reset };
}

export default useTypewriter;