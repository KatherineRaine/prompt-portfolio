import { useState, useEffect } from 'react';

/**
 * Custom hook to detect scroll direction
 * Returns 'up' or 'down' based on user scroll behavior
 */
const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState('up');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Only update if scrolled more than threshold (avoids jitter)
      if (Math.abs(currentScrollY - lastScrollY) < 10) {
        return;
      }

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // Scrolling down and past the threshold
        setScrollDirection('down');
      } else {
        // Scrolling up
        setScrollDirection('up');
      }

      setLastScrollY(currentScrollY);
    };

    // Add scroll event listener with passive option for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return scrollDirection;
};

export default useScrollDirection;
