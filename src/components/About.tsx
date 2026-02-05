import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const photos = [
  '/Jonna Rincon 1.png',
  '/Jonna Rincon 2.png', 
  '/Jonna Rincon 3.png'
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

        <div className="grid grid-cols-2 gap-12 items-start">
          {/* LINKS - Foto Carousel */}
          <div>
            {/* Foto */}
            <div className="glass rounded-2xl overflow-hidden aspect-[3/4] neon-border-subtle">
              <img
                src={photos[currentPhoto]}
                alt={`Jonna Rincon ${currentPhoto + 1}`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Navigation ONDER foto - A: Pijltjes + dots horizontaal */}
            <div className="flex items-center justify-center gap-6 mt-6">
              {/* Previous Button */}
              <button
                onClick={prevPhoto}
                className="p-3 glass rounded-full hover:bg-purple-600/30 transition-all hover:scale-110 neon-border-subtle"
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
                    className={`h-2 rounded-full transition-all ${
                      index === currentPhoto
                        ? 'bg-purple-400 w-8'
                        : 'bg-gray-600 w-2'
                    }`}
                    aria-label={`Go to photo ${index + 1}`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={nextPhoto}
                className="p-3 glass rounded-full hover:bg-purple-600/30 transition-all hover:scale-110 neon-border-subtle"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* RECHTS - About Jonna (alle tekst) */}
          <div>
            <div className="glass rounded-2xl p-8 neon-border-subtle h-full">
              <h3 className="text-4xl font-bold mb-2 neon-glow">About Jonna</h3>
              <p className="text-purple-400 text-xl font-semibold mb-8">(J18=Jeighteen) (Jeighteen=his tag & clothing/brand & nickname)</p>
              
              <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                <p>
                  Jonathan aka <span className="text-purple-400 font-semibold">j18</span> is a human being with a creative mind which is described by many people as <span className="italic">"not from this world"</span>. You may already recognize his J18 tag at the beginning and/or end of every track, or by the clock sound in his work.
                </p>
                <p>
                  Mostly known for his raw and authentic moombahton style in tracks or beats. But have in mind that this young man has much to offer. From modern rap beats to the dirty old classic hip hop beats, from warm and smooth r&b instrumentals to the world of EDM (electronic dance music) to studying to jonna's lo-fi instrumentals which he made on his trip on earth;
                </p>
                <p>
                  Born in Maastricht, The Netherlands & based in Tilburg he began making music when first made contact with any music instrument nearby. When he visited his nephews in Dominican Republic, he was shown FL Studio for the first time. When Jonna saw that it was possible to make a track with a PC, he made his first track immediately together with his oldest nephew and that's where the music production journey started.
                </p>
                <p>
                  10+ Years later and the stuff what he can do with a creative program like that is absolute crazy. From the most little things and the most weird noises....never-mind, Jonna Rincon is able to make something out of it... And you can hear that on songs like <span className="text-purple-400">___</span> and <span className="text-purple-400">___</span> which have been played on MTV and the Dutch Radio. Not there yet, but on the way. J18
                </p>
                <p className="text-purple-300 font-semibold text-xl">
                  Based in the Netherlands, working with artists worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}