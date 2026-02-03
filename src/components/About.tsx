import React from 'react';

export default function About() {
  const [currentImage, setCurrentImage] = React.useState(0);
  const images = [
    '/IMG_1027.jpg',
    '/Maastricht Screenshot 15-12-25.png',
    '/DJI_20251115114029_0004_D.JPG'
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="about" className="py-32 px-4 bg-transparent relative min-h-screen flex items-center">
      <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Links - Foto Carousel GROTER + MEER LINKS (5 kolommen, start bij rand) */}
        <div className="lg:col-span-5 lg:col-start-1 relative -ml-8">
          <div className="relative rounded-2xl overflow-hidden neon-border shadow-2xl" style={{
            transform: 'rotateY(-5deg)',
            transformStyle: 'preserve-3d'
          }}>
            {/* Images met Fade Transition - GROTER */}
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`transition-all duration-500 ${
                  idx === currentImage ? 'opacity-100' : 'opacity-0 absolute inset-0'
                }`}
              >
                <img
                  src={img}
                  alt={`Jonna Rincon ${idx + 1}`}
                  className="w-full h-auto object-cover rounded-2xl"
                  style={{ minHeight: '600px', maxHeight: '700px' }}
                />
              </div>
            ))}

            {/* Navigation Buttons - Rechts */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
              <button
                onClick={prevImage}
                className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-purple-500/30 flex items-center justify-center hover:bg-purple-600/80 hover:scale-110 transition-all"
                aria-label="Previous image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
              <button
                onClick={nextImage}
                className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-purple-500/30 flex items-center justify-center hover:bg-purple-600/80 hover:scale-110 transition-all"
                aria-label="Next image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentImage ? 'bg-purple-400 w-8' : 'bg-white/40'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>

            {/* Purple Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-purple-900 rounded-2xl blur-2xl opacity-30 -z-10"></div>
          </div>
        </div>

        {/* Midden - Lege ruimte voor persoon in achtergrond (2 kolommen) */}
        <div className="lg:col-span-2 hidden lg:block">
          {/* Lege ruimte - persoon in achtergrond is hier zichtbaar */}
        </div>

        {/* Rechts - Tekst VEEL MEER RECHTS (5 kolommen, eindigt bij rand) */}
        <div className="lg:col-span-5 lg:col-end-13 flex flex-col justify-center pr-8">
          <h2 className="text-5xl font-bold mb-6 neon-glow">About Jonna</h2>
          <div className="space-y-4 text-gray-300 text-base leading-relaxed">
            <p>
              Jonathan aka  is a human being with a creative mind which is described by many people as ''not from this world'' You may already recognize his J18 tag at the beginning and/or end of every track, or by the clock sound in his work.
            </p>
            <p>
              Mostly known for his raw and authentic moombahton style in tracks or beats. But have in mind that this young man has much to offer. From modern rap beats to the dirty old classic hip hop beats, from warm and smooth r&b instrumentals to the world of EDM (electronic dance music) to studying to jonna's lo-fi instrumentals which he made on his trip on earth; 
            </p>
            <p>
              Born in Maastricht, The Netherlands & based in Tilburg he began making music when first made contact with any music instrument nearby. When he visited his nephews in Dominican Republic, he was shown FL Studio for the first time. When Jonna saw that it was possible to make a track with a PC, he made his first track immediately together with his oldest nephew and that's where the music production journey started. 
            </p>
            <p>
              10+ Years later and the stuff what he can do with a creative program like that is absolute crazy. From the most little things and the most weird noises....never-mind, Jonna Rincon is able to make something out of it... And you can hear that on songs like  and  which have been played on MTV and the Dutch Radio. Not there yet, but on the way. J18
            </p>
            <p className="text-sm text-gray-400 italic">
              (J18=Jeighteen) (Jeighteen=his tag & clothing/brand & nickname)
            </p>
            <p className="text-purple-300 font-semibold text-lg">
              Based in the Netherlands, working with artists worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}