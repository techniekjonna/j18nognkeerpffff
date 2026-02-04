import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const photos = [
  '/photo1.jpg',
  '/photo2.jpg', 
  '/photo3.jpg'
];

export default function About() {
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <section id="about" className="py-24 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-4 neon-glow">About</h2>
          <p className="text-xl text-gray-400">Get to know the artist</p>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Foto Carousel - Links (5 cols) */}
          <div className="col-span-5">
            <div className="relative">
              {/* Foto */}
              <div className="glass rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src={photos[currentPhoto]}
                  alt={`Jonna Rincon ${currentPhoto + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Navigation ONDER de foto */}
              <div className="flex items-center justify-center gap-4 mt-4">
                {/* Previous Button */}
                <button
                  onClick={prevPhoto}
                  className="p-3 glass rounded-full hover:bg-purple-600/30 transition-all hover:scale-110"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Dots */}
                <div className="flex gap-2">
                  {photos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentPhoto(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentPhoto
                          ? 'bg-purple-400 w-8'
                          : 'bg-gray-600'
                      }`}
                      aria-label={`Go to photo ${index + 1}`}
                    />
                  ))}
                </div>

                {/* Next Button */}
                <button
                  onClick={nextPhoto}
                  className="p-3 glass rounded-full hover:bg-purple-600/30 transition-all hover:scale-110"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Persoon Info - Midden (3 cols) */}
          <div className="col-span-3 flex flex-col items-center text-center">
            <div className="glass rounded-2xl p-6 neon-border-subtle w-full">
              <h3 className="text-3xl font-bold mb-2 neon-glow">Jonna Rincon</h3>
              <p className="text-purple-400 font-semibold mb-4">J18</p>
              
              <div className="space-y-3 text-sm">
                <div className="glass rounded-lg p-3">
                  <p className="text-gray-400 mb-1">Based in</p>
                  <p className="font-semibold">Tilburg, NL</p>
                </div>
                
                <div className="glass rounded-lg p-3">
                  <p className="text-gray-400 mb-1">Experience</p>
                  <p className="font-semibold">10+ Years</p>
                </div>
                
                <div className="glass rounded-lg p-3">
                  <p className="text-gray-400 mb-1">Genres</p>
                  <p className="font-semibold">Moombahton, Hip Hop, R&B, EDM, Lo-Fi</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Tekst - Rechts (4 cols) */}
          <div className="col-span-4">
            <div className="glass rounded-2xl p-8 neon-border-subtle h-full">
              <h3 className="text-2xl font-bold mb-6 text-purple-300">The Story</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Jonathan aka J18 is a creative mind described by many as "not from this world." 
                  You may recognize his J18 tag or the signature clock sound in his work.
                </p>
                <p>
                  Known for his raw and authentic moombahton style, but this young producer has 
                  much more to offer. From modern rap beats to classic hip hop, warm R&B to EDM, 
                  and study-friendly lo-fi instrumentals.
                </p>
                <p>
                  Born in Maastricht and based in Tilburg, Netherlands. The journey started in 
                  Dominican Republic when his nephew showed him FL Studio for the first time. 
                  That moment sparked a 10+ year journey of musical innovation.
                </p>
                <p className="text-purple-300 font-semibold">
                  Working with artists worldwide from his studio in the Netherlands.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}