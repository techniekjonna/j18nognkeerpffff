import { useState, useEffect } from 'react';

export default function Hero() {
  const [scrollOpacity, setScrollOpacity] = useState(0);
  const [scrollBlur, setScrollBlur] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      const scrollPercent = (scrollPosition / windowHeight) * 100;
      
      let opacity = 0;
      if (scrollPercent >= 0 && scrollPercent < 10) {
        opacity = (scrollPercent / 10) * 0.3;
      } else if (scrollPercent >= 10 && scrollPercent < 20) {
        opacity = 0.3 + ((scrollPercent - 10) / 10) * 0.1;
      } else if (scrollPercent >= 20 && scrollPercent < 30) {
        opacity = 0.4 + ((scrollPercent - 20) / 10) * 0.1;
      } else if (scrollPercent >= 30 && scrollPercent < 40) {
        opacity = 0.5 + ((scrollPercent - 30) / 10) * 0.1;
      } else if (scrollPercent >= 40 && scrollPercent < 50) {
        opacity = 0.6 + ((scrollPercent - 40) / 10) * 0.1;
      } else if (scrollPercent >= 50 && scrollPercent < 60) {
        opacity = 0.7 + ((scrollPercent - 50) / 10) * 0.05;
      } else if (scrollPercent >= 60 && scrollPercent < 70) {
        opacity = 0.75 + ((scrollPercent - 60) / 10) * 0.05;
      } else if (scrollPercent >= 70) {
        opacity = 0.8;
      }
      
      const blur = Math.min((scrollPosition / windowHeight) * 10, 10);
      
      setScrollOpacity(opacity);
      setScrollBlur(blur);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/DJ Screenshot 3-2-26.png"
          alt="Jonna Rincon"
          className="w-full h-full object-cover object-center lg:object-right"
        />
        
        {/* ORIGINELE Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40"></div>
        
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

      {/* Content */}
      <div className="relative z-10 w-full px-4 flex flex-col items-center pt-24">
        {/* Buttons - A1: backdrop-blur toegevoegd */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="#beats"
            className="px-10 py-5 text-xl min-w-[220px] bg-purple-900/20 border-2 border-purple-500/50 rounded-xl font-semibold transition-all hover:scale-105 hover:border-purple-400 hover:bg-purple-600/30 backdrop-blur-md text-center"
          >
            Browse Beats
          </a>
          
          <a
            href="#music"
            className="px-10 py-5 text-xl min-w-[220px] bg-purple-900/20 border-2 border-purple-500/50 rounded-xl font-semibold transition-all hover:scale-105 hover:border-purple-400 hover:bg-purple-600/30 backdrop-blur-md text-center"
          >
            Listen Now
          </a>
        </div>
      </div>
    </section>
  );
}