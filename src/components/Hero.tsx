import { Music, Sparkles, Play } from 'lucide-react';

export default function Hero() {
  const scrollToNextSection = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center -mt-24">
      {/* Fullscreen Background Image - FIXED zodat het altijd zichtbaar blijft */}
      <div className="fixed inset-0 w-full h-screen -z-10">
        <img
          src="/DJ Screenshot 3-2-26.png"
          alt="Jonna Rincon"
          className="w-full h-full object-cover"
          style={{objectFit: 'cover', objectPosition: 'center'}}
        />
        {/* Gradient Overlay voor leesbaarheid */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content Container - Buttons onderaan */}
      <div className="relative z-10 w-full min-h-screen flex items-end justify-center pb-32 px-6">
        <div className="flex flex-col items-center space-y-8 animate-fade-in">
          {/* CTA Buttons - boven scroll icoon */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#beats"
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl hover:shadow-purple-500/50 overflow-hidden flex items-center justify-center gap-2 min-w-[200px]"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Play className="w-5 h-5" fill="currentColor" />
                Browse Beats
              </span>
            </a>

            <a
              href="#music"
              className="group relative px-8 py-4 border-2 border-purple-500/50 rounded-lg font-bold text-lg transition-all duration-300 hover:border-purple-400 hover:bg-purple-600/20 hover:scale-105 active:scale-95 backdrop-blur-sm bg-white/5 flex items-center justify-center gap-2 min-w-[200px]"
            >
              <span className="relative z-10">Listen Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - VERWIJDERD */}
    </section>
  );
}