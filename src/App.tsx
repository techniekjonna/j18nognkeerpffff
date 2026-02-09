import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import BeatStore from './components/BeatStore';
import Music from './components/Music';
import Socials from './components/Socials';
import LiveStudio from './components/LiveStudio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ShoppingCart from './components/ShoppingCart';
import { Beat, CartItem } from './lib/types';
import { database } from './lib/database';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [aboutScrollStep, setAboutScrollStep] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down');

  // YouTube is nu een aparte sectie binnen Music
  const sections = ['hero', 'about', 'beats', 'music', 'youtube', 'socials', 'live-studio', 'contact'];

  const handleAddToCart = (beat: Beat, license: 'basic' | 'premium' | 'exclusive') => {
    let price = beat.price;
    if (license === 'premium') price = beat.price * 1.5;
    if (license === 'exclusive') price = beat.price * 3;

    const newItem: CartItem = { beat, license, price };
    setCartItems([...cartItems, newItem]);
    setIsCartOpen(true);
  };

  const handleRemoveItem = (beatId: string) => {
    setCartItems(cartItems.filter((item) => item.beat.id !== beatId));
  };

  const handleCheckout = () => {
    const order = {
      email: 'customer@example.com',
      beat_ids: cartItems.map(item => item.beat.id),
      total_amount: cartItems.reduce((sum, item) => sum + item.price, 0),
      license_types: cartItems.reduce((acc, item) => {
        acc[item.beat.id] = item.license;
        return acc;
      }, {} as Record<string, string>),
      status: 'pending',
    };
    
    database.orders.create(order).then(() => {
      alert('Order created successfully! Check console for details.');
      console.log('Order created:', order);
      setCartItems([]);
    });
  };

  const scrollToNext = () => {
    const isMobile = window.innerWidth < 768;
    
    if (scrollDirection === 'down') {
      // SCROLL NAAR BENEDEN
      if (currentSection === 1 && isMobile) {
        // About sectie speciale logica
        if (aboutScrollStep === 0) {
          const bio = document.getElementById('about-bio');
          if (bio) {
            const bioRect = bio.getBoundingClientRect();
            const bioAbsoluteTop = window.scrollY + bioRect.top;
            const bioHeight = bioRect.height;
            const windowHeight = window.innerHeight;
            
            // Center biografie: top + (hoogte / 2) - (window / 2)
            const centerPosition = bioAbsoluteTop + (bioHeight / 2) - (windowHeight / 2);
            
            window.scrollTo({ top: centerPosition, behavior: 'smooth' });
            setAboutScrollStep(1);
          }
        } else {
          const beatsSection = document.getElementById('beats');
          if (beatsSection) {
            beatsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setCurrentSection(2);
            setAboutScrollStep(0);
          }
        }
      } else {
        // Normale scroll
        const nextIndex = Math.min(currentSection + 1, sections.length - 1);
        
        // YouTube is onderdeel van Music, scroll naar YouTube header
        let targetElement;
        if (sections[nextIndex] === 'youtube') {
          // Scroll naar YouTube header binnen Music sectie
          const musicSection = document.getElementById('music');
          if (musicSection) {
            const youtubeHeaders = musicSection.querySelectorAll('h2');
            // Tweede h2 is YouTube (eerste is Music)
            const youtubeHeader = youtubeHeaders[1];
            if (youtubeHeader) {
              const headerTop = youtubeHeader.getBoundingClientRect().top + window.scrollY;
              window.scrollTo({ top: headerTop - 100, behavior: 'smooth' });
              setCurrentSection(nextIndex);
            }
          }
        } else {
          targetElement = document.getElementById(sections[nextIndex]);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setCurrentSection(nextIndex);
            setAboutScrollStep(0);
          }
        }
        
        // Als we bij laatste sectie zijn, wissel richting
        if (nextIndex === sections.length - 1) {
          setScrollDirection('up');
        }
      }
    } else {
      // SCROLL NAAR BOVEN
      const prevIndex = Math.max(currentSection - 1, 0);
      
      // YouTube terugwaarts
      let targetElement;
      if (sections[prevIndex] === 'youtube') {
        const musicSection = document.getElementById('music');
        if (musicSection) {
          const youtubeHeaders = musicSection.querySelectorAll('h2');
          const youtubeHeader = youtubeHeaders[1];
          if (youtubeHeader) {
            const headerTop = youtubeHeader.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: headerTop - 100, behavior: 'smooth' });
            setCurrentSection(prevIndex);
          }
        }
      } else {
        targetElement = document.getElementById(sections[prevIndex]);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setCurrentSection(prevIndex);
        }
      }
      
      // Als we terug bij hero zijn, wissel richting
      if (prevIndex === 0) {
        setScrollDirection('down');
      }
    }
  };

  // Detect current section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      // Check voor YouTube sectie (binnen Music)
      const musicSection = document.getElementById('music');
      if (musicSection) {
        const youtubeHeaders = musicSection.querySelectorAll('h2');
        const youtubeHeader = youtubeHeaders[1];
        if (youtubeHeader) {
          const youtubeTop = youtubeHeader.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= youtubeTop && scrollPosition < (musicSection.offsetTop + musicSection.offsetHeight)) {
            if (currentSection !== 4) {
              setCurrentSection(4); // youtube index
            }
            return;
          }
        }
      }
      
      // Normale sectie detectie
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] === 'youtube') continue; // Skip youtube, wordt apart afgehandeld
        
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          if (currentSection !== i) {
            setCurrentSection(i);
            if (i !== 1) {
              setAboutScrollStep(0);
            }
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSection]);

  // Bepaal button content
  const isAtEnd = currentSection === sections.length - 1;
  const isAtStart = currentSection === 0;
  const showText = isAtStart || isAtEnd;
  const buttonText = scrollDirection === 'up' ? 'Back' : 'Scroll';

  return (
    <div className="min-h-screen">
      <Navigation cartItemCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Scroll Button - Altijd zichtbaar, verandert richting en tekst */}
      <>
        {/* DESKTOP - Altijd linksonder met BOUNCE */}
        <div className="hidden md:block fixed bottom-8 left-8 z-50">
          <button
            onClick={scrollToNext}
            className="animate-bounce cursor-pointer hover:scale-110 transition-all focus:outline-none backdrop-blur-md bg-purple-900/20 px-4 py-3 rounded-full border-2 border-purple-500/50 hover:border-purple-400 hover:bg-purple-600/30 duration-300 w-[80px]"
            aria-label="Scroll to next section"
          >
            <div className="flex flex-col items-center justify-center gap-2 min-h-[44px]">
              {showText && <span className="text-sm text-purple-300 font-light">{buttonText}</span>}
              <svg 
                className={`w-5 h-5 text-purple-400 transition-transform duration-300 ${scrollDirection === 'up' ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </button>
        </div>

        {/* MOBILE - Midden (bounce) → Linksonder (geen bounce) */}
        {/* Positie 1: Midden met bounce - fade out */}
        <div className={`md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-opacity duration-500 ${
          currentSection === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}>
          <button
            onClick={scrollToNext}
            className="animate-bounce cursor-pointer hover:scale-110 transition-all focus:outline-none backdrop-blur-md bg-purple-900/20 px-4 py-3 rounded-full border-2 border-purple-500/50 hover:border-purple-400 hover:bg-purple-600/30 duration-300"
            aria-label="Scroll to next section"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm text-purple-300 font-light">Scroll</span>
              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </button>
        </div>

        {/* Positie 2: Linksonder zonder bounce - fade in */}
        <div className={`md:hidden fixed bottom-8 left-8 z-50 transition-opacity duration-500 ${
          currentSection > 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}>
          <button
            onClick={scrollToNext}
            className="cursor-pointer hover:scale-110 transition-all focus:outline-none backdrop-blur-md bg-purple-900/20 px-4 py-3 rounded-full border-2 border-purple-500/50 hover:border-purple-400 hover:bg-purple-600/30 duration-300 w-[80px]"
            aria-label="Scroll to next section"
          >
            <div className="flex flex-col items-center justify-center gap-2 min-h-[44px]">
              {showText && <span className="text-sm text-purple-300 font-light">{buttonText}</span>}
              <svg 
                className={`w-5 h-5 text-purple-400 transition-transform duration-300 ${scrollDirection === 'up' ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </button>
        </div>
      </>

      <main className="pt-20">
        <div id="hero">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="beats">
          <BeatStore onAddToCart={handleAddToCart} />
        </div>
        <div id="music">
          <Music />
        </div>
        <div id="socials">
          <Socials />
        </div>
        <div id="live-studio">
          <LiveStudio />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;