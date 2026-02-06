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

  const sections = ['hero', 'about', 'beats', 'music', 'socials', 'live-studio', 'contact'];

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
    // Speciaal voor About sectie op mobile: eerst galerij, dan biografie
    if (currentSection === 1 && window.innerWidth < 768) {
      const aboutSection = document.getElementById('about');
      const bioSection = aboutSection?.querySelector('div:last-child'); // Bio is laatste div
      
      // Check of we bij galerij zijn of verder moeten naar bio
      const scrollPosition = window.scrollY;
      const aboutTop = aboutSection?.offsetTop || 0;
      
      if (scrollPosition < aboutTop + 400) {
        // We zijn nog bovenaan About, scroll naar galerij (center)
        if (aboutSection) {
          const targetScroll = aboutTop + (aboutSection.offsetHeight * 0.25);
          window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }
      } else {
        // We zijn bij galerij, scroll naar biografie
        if (bioSection) {
          (bioSection as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
      // Normale scroll functionaliteit voor andere secties
      const nextIndex = Math.min(currentSection + 1, sections.length - 1);
      const nextSection = document.getElementById(sections[nextIndex]);
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setCurrentSection(nextIndex);
      }
    }
  };

  // Detect current section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setCurrentSection(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

      {/* Scroll Indicator - Desktop LINKS met bounce, Mobile met opacity animatie */}
      {currentSection < sections.length - 1 && (
        <>
          {/* DESKTOP - Altijd linksonder met BOUNCE */}
          <div className="hidden md:block fixed bottom-8 left-8 z-50">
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

          {/* MOBILE - Midden (bounce) → Linksonder (geen bounce) MET opacity fade */}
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
              className="cursor-pointer hover:scale-110 transition-all focus:outline-none backdrop-blur-md bg-purple-900/20 px-4 py-3 rounded-full border-2 border-purple-500/50 hover:border-purple-400 hover:bg-purple-600/30 duration-300"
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
        </>
      )}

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