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
        {/* Gradient Overlay voor leesbaarheid - STERKER */}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>
      </div>

      {/* Content Container - Buttons iets onder het midden */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 pt-24">
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
          {/* Browse Beats Button - Transparant met witte gloed */}
          <a
            href="#beats"
            className="group relative px-10 py-5 backdrop-blur-md bg-white/10 border-2 border-white/40 rounded-xl font-bold text-xl transition-all duration-300 hover:bg-white/20 hover:border-white/60 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 min-w-[220px] shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
          >
            <Play className="w-6 h-6" fill="currentColor" />
            <span>Browse Beats</span>
          </a>

          {/* Listen Now Button - Transparant met witte gloed */}
          <a
            href="#music"
            className="group relative px-10 py-5 backdrop-blur-md bg-white/10 border-2 border-white/40 rounded-xl font-bold text-xl transition-all duration-300 hover:bg-white/20 hover:border-white/60 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 min-w-[220px] shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
          >
            <span>Listen Now</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator - VERWIJDERD */}
    </section>
  );
}