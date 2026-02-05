import { Music2, ListMusic } from 'lucide-react';
import { useState } from 'react';

export default function Music() {
  const [currentPlaylist, setCurrentPlaylist] = useState(0);
  
  // SPOTIFY TAB - Embedded playlisten (NIET AANRAKEN!)
  const spotifyPlaylists = [
    {
      name: 'This is Jonna Rincon',
      embedUrl: 'https://open.spotify.com/embed/playlist/37i9dQZF1DZ06evO3LPWh3?utm_source=generator'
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
      name: 'Top Tracks',
      embedUrl: 'https://open.spotify.com/embed/artist/6o3BlWTeK4EKUyByo35y6F?utm_source=generator'
    }
  ];

  // COMPILATIONS TAB - D: Nieuwe playlists (grid met covers)
  const [activeCompilation, setActiveCompilation] = useState(0);
  
  const compilations = [
    {
      id: 'moombahton',
      name: 'Moombahton Essentials',
      url: 'https://open.spotify.com/embed/playlist/5SaEeqVSV9vyLUvqsrrfJ7?utm_source=generator',
      cover: '/playlist-moombahton.jpg'
    },
    {
      id: 'beats',
      name: 'J18 Beat Collection',
      url: 'https://open.spotify.com/embed/playlist/7mIjrYgNeQxVw2lBBsEDjE?utm_source=generator',
      cover: '/playlist-beats.jpg'
    },
    {
      id: 'chill',
      name: 'Lo-Fi Study Vibes',
      url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DZ06evO3LPWh3?utm_source=generator',
      cover: '/playlist-lofi.jpg'
    },
    {
      id: 'youtube',
      name: 'Production Journey',
      url: 'https://www.youtube.com/embed/videoseries?list=PLgWPe6V88vwBmK5X5WCsj5kvvCb4IXjkM',
      cover: '/playlist-youtube.jpg',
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
          {/* B: Koptekst linksboven + subtekst gecentreerd */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              {/* Links - Logo + Titel */}
              <div className="flex items-center gap-3">
                <Music2 className="w-8 h-8 text-purple-400" />
                <h3 className="text-3xl font-bold neon-glow">Spotify</h3>
              </div>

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
            
            {/* B: Subtekst gecentreerd, text-xl */}
            <p className="text-xl text-gray-400 text-center">
              {spotifyPlaylists[currentPlaylist].name}
            </p>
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

        {/* COMPILATIONS TAB - C/D/E: Nieuwe playlists grid */}
        <div className="glass rounded-2xl p-8 neon-border-subtle">
          {/* C: Koptekst linksboven + subtekst gecentreerd */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <ListMusic className="w-8 h-8 text-purple-400" />
              <h3 className="text-3xl font-bold neon-glow">Compilations</h3>
            </div>
            {/* C: Subtekst gecentreerd, text-xl */}
            <p className="text-xl text-gray-400 text-center">
              Curated playlists for every mood
            </p>
          </div>

          {/* E: Covers zonder naam/bron - alleen foto's */}
          <div className="flex justify-center gap-4 mb-8">
            {compilations.map((compilation, idx) => (
              <button
                key={compilation.id}
                onClick={() => setActiveCompilation(idx)}
                className={`relative rounded-lg overflow-hidden transition-all ${
                  activeCompilation === idx
                    ? 'ring-4 ring-purple-500 scale-110'
                    : 'opacity-60 hover:opacity-100'
                }`}
                style={{ width: '100px', height: '100px' }}
              >
                <img
                  src={compilation.cover}
                  alt={compilation.name}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* C: Compilation naam gecentreerd boven player */}
          <h4 className="text-2xl font-bold text-center mb-6 text-purple-300">
            {compilations[activeCompilation].name}
          </h4>

          {/* Embedded Player */}
          <div className="rounded-xl overflow-hidden">
            <iframe
              style={{ borderRadius: '12px' }}
              src={compilations[activeCompilation].url}
              width="100%"
              height="380"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}