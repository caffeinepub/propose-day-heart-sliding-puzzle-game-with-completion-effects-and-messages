import ValentinePage from './pages/ValentinePage';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background with gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-secondary to-accent/20 -z-10" />
      
      {/* Decorative background with roses */}
      <div className="fixed inset-0 -z-5 opacity-10 pointer-events-none">
        <img 
          src="/assets/generated/roses-background.dim_1920x1080.png" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating hearts and roses overlay */}
      <div className="fixed inset-0 -z-5 opacity-20 pointer-events-none">
        <img 
          src="/assets/generated/floating-hearts-roses-transparent.dim_400x400.png" 
          alt="" 
          className="absolute top-10 right-10 w-32 h-32 animate-float"
        />
        <img 
          src="/assets/generated/floating-hearts-roses-transparent.dim_400x400.png" 
          alt="" 
          className="absolute bottom-20 left-10 w-40 h-40 animate-float"
          style={{ animationDelay: '1s' }}
        />
      </div>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <ValentinePage />
      </main>

      <Footer />
    </div>
  );
}

export default App;
