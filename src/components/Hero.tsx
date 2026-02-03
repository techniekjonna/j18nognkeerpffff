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
      {/* Fullscreen Background Image - alleen voor Hero sectie */}
      <div className="absolute inset-0 w-full h-screen">
        <img
          src="/DJ Screenshot 3-2-26.png"
          alt="Jonna Rincon"
          className="w-full h-full object-cover"
          style={{objectFit: 'cover', objectPosition: 'center'}}
        />
        {/* Gradient Overlay voor leesbaarheid en overgang */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-16">
        <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8 animate-fade-in max-w-4xl mx-auto">
          {/* Main Title */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tighter">
              <span className="bg-gradient-to-r from-purple-200 via-purple-400 to-pink-400 bg-clip-text text-transparent neon-glow-minimal animate-slide-up inline-block" style={{animationDelay: '0s'}}>
                JONNA RINCON
              </span>
            </h1>

            <div className="flex items-center justify-center mt-4">
              <span className="text-xs sm:text-sm md:text-base font-semibold text-purple-300 tracking-widest uppercase">
                Producer • DJ • Audio Engineer
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl font-light animate-fade-in mx-auto" style={{animationDelay: '0.3s'}}>
            Purchase premium instrumentals, get your track mix and mastered or watch the latest content by Jonna Rincon!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-fade-in items-center justify-center" style={{animationDelay: '0.5s'}}>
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

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 sm:gap-8 pt-8 sm:pt-12 border-t border-purple-500/20 animate-fade-in max-w-2xl w-full" style={{animationDelay: '0.7s'}}>
            <div className="group">
              <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                500+
              </div>
              <div className="text-xs sm:text-sm text-gray-400 mt-2 font-semibold tracking-wider uppercase">
                Beats
              </div>
            </div>
            <div className="group">
              <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                1K+
              </div>
              <div className="text-xs sm:text-sm text-gray-400 mt-2 font-semibold tracking-wider uppercase">
                Clients
              </div>
            </div>
            <div className="group">
              <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                5+
              </div>
              <div className="text-xs sm:text-sm text-gray-400 mt-2 font-semibold tracking-wider uppercase">
                Years
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Klikbaar met meer ruimte */}
      <button
        onClick={scrollToNextSection}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 animate-bounce z-20 cursor-pointer hover:scale-110 transition-transform focus:outline-none"
        aria-label="Scroll to next section"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-purple-300 font-light">Scroll</span>
          <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </button>
    </section>
  );
}