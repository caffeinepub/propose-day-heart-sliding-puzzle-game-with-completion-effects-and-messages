import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-6 px-4 text-center border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <p className="text-sm text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
        <span>© 2025. Built with</span>
        <Heart className="w-4 h-4 text-primary fill-primary inline-block animate-pulse-heart" />
        <span>using</span>
        <a
          href="https://caffeine.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary/80 transition-colors font-medium underline decoration-primary/30 hover:decoration-primary/60"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}
