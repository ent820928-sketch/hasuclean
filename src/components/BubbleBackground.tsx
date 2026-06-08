import { useEffect, useState } from 'react';

interface Bubble {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
}

export default function BubbleBackground() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    // Generate initial set
    const initialBubbles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: Math.random() * 25 + 10, // 10px to 35px
      left: Math.random() * 100, // 0% to 100%
      duration: Math.random() * 8 + 6, // 6s to 14s
      delay: Math.random() * 5, // 0s to 5s delay
    }));
    setBubbles(initialBubbles);

    // Periodically add new bubbles and recycle old ones
    const interval = setInterval(() => {
      setBubbles((prev) => {
        const kept = prev.filter((b) => b.id > Date.now() - 15000); // Filter out old ones
        const nextId = Date.now() + Math.random();
        return [
          ...kept,
          {
            id: nextId,
            size: Math.random() * 25 + 10,
            left: Math.random() * 100,
            duration: Math.random() * 8 + 6,
            delay: 0,
          },
        ];
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="bubble opacity-40 bg-sky-300/30"
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            left: `${bubble.left}%`,
            animationName: 'bubbleUp',
            animationDuration: `${bubble.duration}s`,
            animationDelay: `${bubble.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            position: 'absolute',
            bottom: '-40px',
            borderRadius: '50%',
          }}
        />
      ))}
    </div>
  );
}
