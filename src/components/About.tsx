import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function About() {
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    '/public/DJI_20251115114029_0004_D.JPG',
    '/public/IMG_1027.jpg',
    '/public/Maastricht Screenshot 15-12-25.png'
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="about" className="py-24 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Koptekst GECENTREERD - maar 1x "About" */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-4 neon-glow">About</h2>
          <p className="text-xl text-gray-400">Get to know the artist</p>
        </div>

        <div className="grid grid-cols-2 gap-12">
          {/* LINKS - GROTE Foto carousel ZONDER KADER */}
          <div>
            {/* Main Image - GEEN glass/border */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className={`transition-opacity duration-500 ${
                    idx === currentImage ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Jonna Rincon ${idx + 1}`}
                    className="w-full h-auto object-cover"
                    style={{ minHeight: '700px', maxHeight: '800px' }}
                  />
                </div>
              ))}
            </div>

            {/* Navigation ONDER foto */}
            <div className="flex items-center justify-center gap-6 mt-6">
              <button
                onClick={prevImage}
                className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border border-purple-500/30 flex items-center justify-center hover:bg-purple-600/80 hover:scale-110 transition-all"
                aria-label="Previous image"
              >
                <ChevronUp className="w-7 h-7 rotate-[-90deg]" />
              </button>

              <div className="flex gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentImage ? 'w-8 bg-purple-400' : 'w-2 bg-gray-600'
                    }`}
                    aria-label={`Go to image ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextImage}
                className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border border-purple-500/30 flex items-center justify-center hover:bg-purple-600/80 hover:scale-110 transition-all"
                aria-label="Next image"
              >
                <ChevronDown className="w-7 h-7 rotate-[-90deg]" />
              </button>
            </div>
          </div>

          {/* RECHTS - About Jonna tekst ZONDER KADER */}
          <div>
            {/* GEEN glass, GEEN border - gewoon tekst */}
            <h3 className="text-4xl font-bold mb-8 neon-glow">About Jonna</h3>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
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
              <p className="text-purple-300 font-semibold text-xl italic">
                (J18=Jeighteen) (Jeighteen=his tag & clothing/brand & nickname)
              </p>
              <p className="text-purple-300 font-semibold text-xl">
                Based in the Netherlands, working with artists worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}