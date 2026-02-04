import { Music, Sparkles, Play } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollOpacity, setScrollOpacity] = useState(0);
  const [scrollBlur, setScrollBlur] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Start direct bij scrollen, groeit naar 80% opacity bij About sectie
      const scrollProgress = scrollPosition / windowHeight;
      const opacity = Math.min(0.1 + (scrollProgress * 0.7), 0.8);
      
      // Blur effect: 0px tot 8px blur bij 100% scroll
      const blur = Math.min(scrollProgress * 8, 8);
      
      setScrollOpacity(opacity);
      setScrollBlur(blur);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        {/* Dynamische Overlay - wordt donkerder + blurred bij scrollen */}
        <div 
          className="absolute inset-0 bg-black transition-all duration-300"
          style={{ 
            opacity: scrollOpacity,
            backdropFilter: `blur(${scrollBlur}px)`,
            WebkitBackdropFilter: `blur(${scrollBlur}px)`
          }}
        ></div>
        <div 
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 transition-opacity duration-300"
          style={{ opacity: scrollOpacity }}
        ></div>
      </div>

      {/* Content Container - Buttons iets onder het midden */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 pt-24">
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
          {/* Browse Beats Button - Transparant met paarse omlijning */}
          <a
            href="#beats"
            className="group relative px-10 py-5 backdrop-blur-md bg-purple-900/20 border-2 border-purple-500/50 rounded-xl font-bold text-xl transition-all duration-300 hover:border-purple-400 hover:bg-purple-600/30 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 min-w-[220px]"
          >
            <Play className="w-6 h-6" fill="currentColor" />
            <span>Browse Beats</span>
          </a>

          {/* Listen Now Button - Transparant met paarse omlijning */}
          <a
            href="#music"
            className="group relative px-10 py-5 backdrop-blur-md bg-purple-900/20 border-2 border-purple-500/50 rounded-xl font-bold text-xl transition-all duration-300 hover:border-purple-400 hover:bg-purple-600/30 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 min-w-[220px]"
          >
            <span>Listen Now</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator - VERWIJDERD */}
    </section>
  );
}