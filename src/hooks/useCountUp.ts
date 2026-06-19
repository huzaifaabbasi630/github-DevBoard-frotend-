import { useEffect, useState } from 'react';

export default function useCountUp(end: number, duration: number = 1500): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // If end is 0 or less, or duration is 0, set count to end instantly
    if (end <= 0 || duration <= 0) {
      setCount(end);
      return;
    }

    const startTime = performance.now();
    const startValue = 0;

    let animationFrameId: number;

    const updateCount = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easeOutQuad curve for standard premium micro-animation feeling
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(startValue + easeProgress * (end - startValue));

      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [end, duration]);

  return count;
}
