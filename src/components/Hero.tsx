import { Music, Sparkles, Play } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollOpacity, setScrollOpacity] = useState(0);
  const [scrollBlur, setScrollBlur] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      const scrollPercent = (scrollPosition / windowHeight) * 100;
      
      // AGRESSIEVE opacity curve - direct zichtbaar
      let opacity = 0;
      if (scrollPercent >= 0 && scrollPercent < 10) {
        opacity = (scrollPercent / 10) * 0.3; // 0% -> 10% = 0 -> 0.3
      } else if (scrollPercent >= 10 && scrollPercent < 20) {
        opacity = 0.3 + ((scrollPercent - 10) / 10) * 0.1; // 10% -> 20% = 0.3 -> 0.4
      } else if (scrollPercent >= 20 && scrollPercent < 30) {
        opacity = 0.4 + ((scrollPercent - 20) / 10) * 0.1; // 20% -> 30% = 0.4 -> 0.5
      } else if (scrollPercent >= 30 && scrollPercent < 40) {
        opacity = 0.5 + ((scrollPercent - 30) / 10) * 0.1; // 30% -> 40% = 0.5 -> 0.6
      } else if (scrollPercent >= 40 && scrollPercent < 50) {
        opacity = 0.6 + ((scrollPercent - 40) / 10) * 0.1; // 40% -> 50% = 0.6 -> 0.7
      } else if (scrollPercent >= 50 && scrollPercent < 60) {
        opacity = 0.7 + ((scrollPercent - 50) / 10) * 0.05; // 50% -> 60% = 0.7 -> 0.75
      } else if (scrollPercent >= 60 && scrollPercent < 70) {
        opacity = 0.75 + ((scrollPercent - 60) / 10) * 0.05; // 60% -> 70% = 0.75 -> 0.8
      } else if (scrollPercent >= 70) {
        opacity = 0.8; // 70%+ = 0.8 max
      }
      
      // Blur: 0px tot 10px bij 100% scroll
      const blur = Math.min((scrollPosition / windowHeight) * 10, 10);
      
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