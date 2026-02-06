import { Music2, ListMusic, Youtube } from 'lucide-react';
import { useState } from 'react';

export default function Music() {
  const [currentPlaylist, setCurrentPlaylist] = useState(0);
  
  // SPOTIFY TAB - Embedded playlisten (NIET AANRAKEN!)
  const spotifyPlaylists = [
    {
      name: 'Top Tracks',
      embedUrl: 'https://open.spotify.com/embed/artist/6o3BlWTeK4EKUyByo35y6F?utm_source=generator'
    },
    {
      name: 'Playlist 2',
      embedUrl: 'https://open.spotify.com/embed/playlist/5SaEeqVSV9vyLUvqsrrfJ7?utm_source=generator&theme=0'
    },
    {
      name: 'Playlist 3',
      embedUrl: 'https://open.spotify.com/embed/playlist/7mIjrYgNeQxVw2lBBsEDjE?utm_source=generator&theme=0'
    },
    {
      name: 'Playlist 4',
      embedUrl: 'https://open.spotify.com/embed/playlist/5smfHiU4egb6uyHYzgmqdC?utm_source=generator'
    },
    {
      name: 'This is Jonna Rincon',
      embedUrl: 'https://open.spotify.com/embed/playlist/37i9dQZF1DZ06evO3LPWh3?utm_source=generator'
    }
  ];

  // COMPILATIONS TAB - D: Nieuwe playlists (alleen covers)
  const compilations = [
    {
       id: 'This Is Jonna Rincon',
      name: 'This Is Jonna Rincon',
      url: 'https://open.spotify.com/playlist/37i9dQZF1DZ06evO3LPWh3?si=9f9b5ebdf6de4887',
      cover: 'ThisIsJonna.png'
    },
    {
      id: 'DJ Sets',
      name: 'DJ SETS',
      url: 'https://youtube.com/playlist?list=PLgWPe6V88vwBmK5X5WCsj5kvvCb4IXjkM&si=iC-9_BTA0seIFWfr',
      cover: 'TN-DJSet.jpg'
    },
    {
      id: 'Mix & Master',
      name: 'Mixed & Mastered By Jonna Rincon',
      url: 'https://open.spotify.com/playlist/5smfHiU4egb6uyHYzgmqdC?si=b9cc2a2438b640ef',
      cover: 'MixedBy.png'
    },
     {
   id: 'Moombahton',
      name: 'Moombahton Time',
      url: 'https://open.spotify.com/playlist/37i9dQZF1DZ06evO3LPWh3?si=3cf757f3a9604be9',
      cover: 'MoombahTime.png'
    },
    {
      id: 'Vlog',
      name: 'Vlogs',
      url: 'https://youtube.com/playlist?list=PLgWPe6V88vwAoxr8xVTv85989fwEe5a10&si=yGwkn0Y3sYluSLcs',
      cover: 'Vlog Foto.png',
      isYoutube: true
    }
  ];

  return (
    <section id="music" className="py-24 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Koptekst GECENTREERD */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-4 neon-glow">Music</h2>
          <p className="text-xl text-gray-400">Stream my latest tracks on Spotify</p>
        </div>

        {/* SPOTIFY TAB - Embedded playlisten met switcher */}
        <div className="mb-8 glass rounded-2xl p-8 neon-border-subtle">
          {/* AANGEPAST: Koptekst + subtekst op DEZELFDE LIJN */}
          <div className="flex items-center justify-between mb-6">
            {/* Links - Logo + Titel */}
            <div className="flex items-center gap-3">
              <Music2 className="w-8 h-8 text-purple-400" />
              <h3 className="text-3xl font-bold neon-glow">Spotify</h3>
            </div>

            {/* Midden - Subtekst (Top Tracks) */}
            <p className="text-xl text-gray-400">
              {spotifyPlaylists[currentPlaylist].name}
            </p>

            {/* Rechts - Playlist Switcher Bolletjes */}
            <div className="flex gap-3">
              {spotifyPlaylists.map((playlist, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPlaylist(index)}
                  className={`w-4 h-4 rounded-full transition-all ${
                    currentPlaylist === index
                      ? 'bg-purple-500 w-8'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  title={playlist.name}
                  aria-label={`Switch to ${playlist.name}`}
                />
              ))}
            </div>
          </div>

          {/* Spotify Embed met fade transition */}
          <div className="rounded-xl overflow-hidden relative">
            {spotifyPlaylists.map((playlist, index) => (
              <div
                key={index}
                className={`transition-opacity duration-500 ${
                  index === currentPlaylist ? 'opacity-100' : 'opacity-0 absolute inset-0'
                }`}
              >
                <iframe
                  style={{ borderRadius: '12px' }}
                  src={playlist.embedUrl}
                  width="100%"
                  height="400"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                ></iframe>
              </div>
            ))}
          </div>

          <a
            href="https://open.spotify.com/artist/6o3BlWTeK4EKUyByo35y6F"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full inline-block text-center py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold transition-all neon-border-subtle hover:scale-105"
          >
            Open in Spotify
          </a>
        </div>

        {/* COMPILATIONS TAB - Alleen covers met naam */}
        <div className="mb-8 glass rounded-2xl p-8 neon-border-subtle">
          {/* AANGEPAST: Koptekst + subtekst op DEZELFDE LIJN */}
          <div className="flex items-center justify-between mb-6">
            {/* Links - Logo + Titel */}
            <div className="flex items-center gap-3">
              <ListMusic className="w-8 h-8 text-purple-400" />
              <h3 className="text-3xl font-bold neon-glow">Compilations</h3>
            </div>

            {/* Rechts - Subtekst */}
            <p className="text-xl text-gray-400">
              Curated playlists for every mood
            </p>
          </div>

          {/* Grid met covers + naam ERBOVEN - 6 kolommen - GECENTREERD */}
          <div className="flex justify-center">
            <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 max-w-5xl">
              {compilations.map((compilation) => (
                <a
                  key={compilation.id}
                  href={compilation.url.replace('/embed/', '/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-center"
                >
                  {/* Naam BOVEN cover */}
                  <h4 className="text-sm font-bold mb-2 text-purple-300 truncate">
                    {compilation.name}
                  </h4>
                  
                  {/* Cover - aspect square */}
                  <div className="aspect-square rounded-lg overflow-hidden hover:scale-105 transition-all glass">
                    <img
                      src={compilation.cover}
                      alt={compilation.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* YOUTUBE SECTIE - NIEUW TOEGEVOEGD */}
        <div className="glass rounded-2xl p-8 neon-border-subtle">
          <div className="flex items-center gap-3 mb-6">
            <Youtube className="w-8 h-8 text-purple-400" />
            <h3 className="text-3xl font-bold neon-glow">YouTube</h3>
          </div>

          {/* YouTube Embed */}
          <div className="rounded-xl overflow-hidden">
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/videoseries?si=-lcpC5aW0SSgSOXa&amp;list=PLgWPe6V88vwBmK5X5WCsj5kvvCb4IXjkM"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{ borderRadius: '12px' }}
            ></iframe>
          </div>

          <a
            href="https://youtube.com/@jonnarincon?si=zp6ECLUFUSCXIhhn"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full inline-block text-center py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold transition-all neon-border-subtle hover:scale-105"
          >
            Visit Channel
          </a>
        </div>
      </div>
    </section>
  );
}