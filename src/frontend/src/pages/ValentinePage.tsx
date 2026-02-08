import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import ConfettiEffect from '../components/ConfettiEffect';
import FloatingHearts from '../components/FloatingHearts';
import MultiColorFloatingHearts from '../components/MultiColorFloatingHearts';
import HeartSlidingPuzzle from '../components/puzzle/HeartSlidingPuzzle';

type GameState = 'puzzle' | 'completed';

export default function ValentinePage() {
  const [gameState, setGameState] = useState<GameState>('puzzle');
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFloatingHearts, setShowFloatingHearts] = useState(true);
  const [beatCount, setBeatCount] = useState(0);

  const handlePuzzleComplete = () => {
    setGameState('completed');
    setShowConfetti(true);
    setShowFloatingHearts(true);
    setBeatCount(0);
    
    // Stop confetti after animation
    setTimeout(() => {
      setShowConfetti(false);
    }, 5000);
  };

  const handleReset = () => {
    setGameState('puzzle');
    setShowConfetti(false);
    setBeatCount(0);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {showConfetti && <ConfettiEffect />}
      {showFloatingHearts && gameState === 'puzzle' && <FloatingHearts />}
      {gameState === 'completed' && <MultiColorFloatingHearts />}

      <div className="relative">
        {/* Main Card */}
        <div className={`backdrop-blur-sm rounded-3xl shadow-2xl border-2 p-6 md:p-10 lg:p-12 text-center animate-fade-in-up ${
          gameState === 'completed' 
            ? 'bg-white border-primary/30' 
            : 'bg-card/80 border-primary/20'
        }`}>
          {/* Decorative hearts */}
          <div className="absolute -top-6 -left-6 text-primary/30 animate-pulse-heart">
            <Heart className="w-12 h-12 fill-current" />
          </div>
          <div className="absolute -top-4 -right-4 text-accent/30 animate-pulse-heart" style={{ animationDelay: '0.5s' }}>
            <Heart className="w-10 h-10 fill-current" />
          </div>
          <div className="absolute -bottom-4 left-1/4 text-primary/20 animate-pulse-heart" style={{ animationDelay: '1s' }}>
            <Heart className="w-8 h-8 fill-current" />
          </div>

          {gameState === 'puzzle' && (
            <div className="space-y-6 animate-bounce-in">
              {/* Main Question */}
              <div className="space-y-4">
                <div className="flex justify-center mb-4">
                  <Heart className="w-16 h-16 md:w-20 md:h-20 text-primary fill-primary animate-pulse-heart" />
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-valentine leading-tight font-romantic">
                  Kya hum is kahani ko sirf shuru nahi, saath milkar 🫂  poora likhne ki koshish karein 💞?
                </h1>
                <p className="text-base md:text-lg text-muted-foreground font-light font-romantic">
                  Slide the pieces to join the heart together
                </p>
              </div>

              {/* Puzzle */}
              <div className="pt-4">
                <HeartSlidingPuzzle onComplete={handlePuzzleComplete} />
              </div>

              {/* Instructions */}
              <p className="text-sm md:text-base text-muted-foreground/80 font-romantic">
                Drag each piece to its correct position to complete the heart
              </p>
            </div>
          )}

          {gameState === 'completed' && (
            <div className="space-y-6 animate-bounce-in">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <img 
                    src="/assets/generated/propose-heart-full-transparent.dim_1024x1024.png"
                    alt="Complete Heart"
                    className="w-32 h-32 md:w-40 md:h-40 animate-heart-beat"
                    onAnimationIteration={() => setBeatCount(prev => prev + 1)}
                  />
                  <img 
                    src="/assets/generated/sparkle-overlay-transparent.dim_1024x1024.png"
                    alt=""
                    className="absolute inset-0 w-32 h-32 md:w-40 md:h-40 animate-sparkle opacity-80 pointer-events-none"
                  />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-valentine leading-tight font-romantic">
                Happy Propose Day, Babu
              </h2>
              <p className="text-base md:text-lg lg:text-xl font-light font-romantic leading-relaxed px-4 max-w-3xl mx-auto text-black">
                From the day I first met you🫣, I've been consumed by the idea of us being together 🥹. My heart 🫶and my soul yearns for you day ☀️and night🌙. Thank you for letting me be a part of your precious life.😌 I will constantly try to be a better person for you and to love you the way you deserve to be loved. 🥹 In all that is good and all that is hard, in every season of life, I will always choose you, Babu💗
              </p>
              <div className="flex justify-center gap-4 pt-4">
                <span className="text-4xl animate-pulse-heart">🌹</span>
                <Heart className="w-8 h-8 text-primary fill-primary animate-pulse-heart" style={{ animationDelay: '0.2s' }} />
                <span className="text-4xl animate-pulse-heart" style={{ animationDelay: '0.4s' }}>❤️</span>
                <Heart className="w-8 h-8 text-accent fill-accent animate-pulse-heart" style={{ animationDelay: '0.6s' }} />
                <span className="text-4xl animate-pulse-heart" style={{ animationDelay: '0.8s' }}>🌹</span>
              </div>
              <div className="pt-6">
                <Button
                  onClick={handleReset}
                  size="lg"
                  className="text-lg px-10 py-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold font-romantic"
                >
                  <Heart className="w-5 h-5 mr-2 fill-current" />
                  Play Again
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
