import { useEffect, useRef, useState } from 'react';

export function useToast(duration = 3000) {
  const [message, setMessage] = useState('');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function showToast(text: string) {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(''), duration);
  }

  return { message, showToast };
}
