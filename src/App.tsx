import { useState } from 'react';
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

// FIREBASE IMPORTS - NO MORE database.ts
import { collection, addDoc } from 'firebase/firestore';
import { db } from './lib/firebase/config';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [aboutScrollStep, setAboutScrollStep] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down');
  const [hasClickedButton, setHasClickedButton] = useState(false);

  // Dynamische sections
  const getSections = () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      return ['hero', 'about', 'beats', 'music', 'compilations', 'youtube', 'socials', 'live-studio', 'contact'];
    }
    return ['hero', 'about', 'beats', 'music', 'youtube', 'socials', 'live-studio', 'contact'];
  };

  const [sections, setSections] = useState(getSections());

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

  const handleCheckout = async () => {
    // REAL FIREBASE ORDER CREATION
    const order = {
      customerEmail: 'customer@example.com',
      items: cartItems.map(item => ({
        beatId: item.beat.id,
        beatTitle: item.beat.title,
        licenseType: item.license,
        price: item.price
      })),
      total: cartItems.reduce((sum, item) => sum + item.price, 0),
      status: 'pending',
      createdAt: new Date(),
    };
    
    try {
      await addDoc(collection(db, 'orders'), order);
      alert('Order created successfully!');
      setCartItems([]);
    } catch (error) {
      console.error('Order creation failed:', error);
      alert('Failed to create order');
    }
  };

  const scrollToNext = () => {
    const isMobile = window.innerWidth < 768;
    
    if (!hasClickedButton) {
      setHasClickedButton(true);
    }
    
    if (scrollDirection === 'down') {
      if (currentSection === 1 && isMobile) {
        if (aboutScrollStep === 0) {
          const bio = document.getElementById('about-bio');
          if (bio) {
            const bioRect = bio.getBoundingClientRect();
            const bioAbsoluteTop = window.scrollY + bioRect.top;
            const bioHeight = bioRect.height;
            const windowHeight = window.innerHeight;
            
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
        const nextIndex = Math.min(currentSection + 1, sections.length - 1);
        const targetElement = document.getElementById(sections[nextIndex]);
        
        if (targetElement) {
          if (sections[nextIndex] === 'music' && !isMobile) {
            const elementTop = targetElement.offsetTop;
            window.scrollTo({ top: elementTop - 50, behavior: 'smooth' });
            setCurrentSection(nextIndex);
            setAboutScrollStep(0);
          } else {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setCurrentSection(nextIndex);
            setAboutScrollStep(0);
          }
        }
        
        if (nextIndex === sections.length - 1) {
          setScrollDirection('up');
        }
      }
    } else {
      const prevIndex = Math.max(currentSection - 1, 0);
      const targetElement = document.getElementById(sections[prevIndex]);
      
      if (targetElement) {
        if (sections[prevIndex] === 'music' && !isMobile) {
          const elementTop = targetElement.offsetTop;
          window.scrollTo({ top: elementTop - 50, behavior: 'smooth' });
          setCurrentSection(prevIndex);
        } else {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setCurrentSection(prevIndex);
        }
      }
      
      if (prevIndex === 0) {
        setScrollDirection('down');
      }
    }
  };

  const isAtEnd = currentSection === sections.length - 1;
  const showText = !hasClickedButton || isAtEnd;
  const buttonText = scrollDirection === 'up' ? 'Back' : 'Click Me!';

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

      {/* Scroll Button */}
      <>
        <div className="hidden md:block fixed bottom-8 left-8 z-50">
          <button
            onClick={scrollToNext}
            className="animate-bounce cursor-pointer hover:scale-110 transition-all focus:outline-none backdrop-blur-md bg-purple-900/20 px-4 py-3 rounded-full border-2 border-purple-500/50 hover:border-purple-400 hover:bg-purple-600/30 duration-300"
            style={{ width: showText ? '80px' : '56px' }}
          >
            <div className="flex flex-col items-center justify-center gap-2 min-h-[44px]">
              {showText && <span className="text-sm text-purple-300 font-light whitespace-nowrap">{buttonText}</span>}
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

        <div className="md:hidden fixed bottom-8 left-8 z-50">
          <button
            onClick={scrollToNext}
            className="cursor-pointer hover:scale-110 transition-all focus:outline-none backdrop-blur-md bg-purple-900/20 px-4 py-3 rounded-full border-2 border-purple-500/50 hover:border-purple-400 hover:bg-purple-600/30 duration-300"
            style={{ width: showText ? '100px' : '56px' }}
          >
            <div className="flex flex-col items-center justify-center gap-2 min-h-[44px]">
              {showText && <span className="text-xs text-purple-300 font-light whitespace-nowrap">{buttonText}</span>}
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
        <div id="hero" className="min-h-screen"><Hero /></div>
        <div id="about" className="min-h-screen"><About /></div>
        <div id="beats" className="min-h-screen"><BeatStore onAddToCart={handleAddToCart} /></div>
        <div id="music" className="min-h-screen"><Music /></div>
        <div id="socials" className="min-h-screen"><Socials /></div>
        <div id="live-studio" className="min-h-screen"><LiveStudio /></div>
        <div id="contact" className="min-h-screen"><Contact /></div>
      </main>

      <Footer />
    </div>
  );
}

export default App;