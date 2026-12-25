import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const scrollPositions = new Map<string, number>();

export function useScrollMemory() {
  const location = useLocation();
  const navType = useNavigationType();
  const prevKeyRef = useRef<string>(location.pathname + location.search);

  useEffect(() => {
    const handleScroll = () => {
      scrollPositions.set(location.pathname + location.search, window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const currentKey = location.pathname + location.search;
    if (navType === 'POP') {
      const saved = scrollPositions.get(currentKey) ?? 0;
      requestAnimationFrame(() => {
        window.scrollTo({ top: saved, behavior: 'auto' });
      });
    } else if (prevKeyRef.current !== currentKey) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    prevKeyRef.current = currentKey;
  }, [location.pathname, location.search, navType]);
}
