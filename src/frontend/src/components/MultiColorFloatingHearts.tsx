import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface FloatingHeart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
}

const HEART_COLORS = [
  'oklch(0.65 0.25 15)',      // Red
  'oklch(0.70 0.22 350)',     // Pink
  'oklch(0.60 0.20 340)',     // Deep Pink
  'oklch(0.75 0.18 20)',      // Rose
  'oklch(0.68 0.23 5)',       // Coral
  'oklch(0.72 0.20 355)',     // Light Pink
];

const MAX_HEARTS = 25;

export default function MultiColorFloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  useEffect(() => {
    // Initialize with some hearts
    const initialHearts: FloatingHeart[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 4 + Math.random() * 3,
      size: 16 + Math.random() * 20,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    }));

    setHearts(initialHearts);

    // Continuously add new hearts
    const interval = setInterval(() => {
      setHearts((prev) => {
        const newHeart: FloatingHeart = {
          id: Date.now() + Math.random(),
          left: Math.random() * 100,
          delay: 0,
          duration: 4 + Math.random() * 3,
          size: 16 + Math.random() * 20,
          color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
        };
        // Keep only the most recent MAX_HEARTS hearts
        return [...prev.slice(-(MAX_HEARTS - 1)), newHeart];
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-up opacity-80"
          style={{
            left: `${heart.left}%`,
            bottom: '-10%',
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          <Heart
            className="fill-current"
            style={{
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              color: heart.color,
            }}
          />
        </div>
      ))}
    </div>
  );
}
