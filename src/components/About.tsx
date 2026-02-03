export default function About() {
  return (
    <section id="about" className="py-32 px-4 bg-black/80 backdrop-blur-sm relative">
      <div className="max-w-6xl mx-auto ml-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Links - Foto */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-purple-900 rounded-2xl blur-2xl opacity-30"></div>
            <img
              src="/edited-j18.png"
              alt="Jonna Rincon"
              className="relative rounded-2xl shadow-2xl neon-border w-full"
            />
          </div>

          {/* Rechts - Tekst - KLEINER zodat het past bij afbeelding */}
          <div className="flex flex-col justify-center" style={{maxHeight: '600px'}}>
            <h2 className="text-3xl font-bold mb-4 neon-glow">About Jonna</h2>
            <div className="space-y-2 text-gray-300 text-sm leading-relaxed overflow-y-auto pr-2" style={{maxHeight: '500px'}}>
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
              <p className="text-xs text-gray-400 italic">
                (J18=Jeighteen) (Jeighteen=his tag & clothing/brand & nickname)
              </p>
              <p className="text-purple-300 font-semibold text-sm">
                Based in the Netherlands, working with artists worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}