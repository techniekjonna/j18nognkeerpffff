import { Music2, ListMusic } from 'lucide-react';
import { useState } from 'react';

export default function Music() {
  const [currentPlaylist, setCurrentPlaylist] = useState(0);
  
  // Playlists met embed URLs - nieuwe volgorde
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

  // Voorbeeld playlists voor grid
  const playlists = [
    { id: 1, title: 'Moombahton Vibes', platform: 'Spotify', url: '#' },
    { id: 2, title: 'Hip Hop Beats', platform: 'Spotify', url: '#' },
    { id: 3, title: 'Lo-Fi Study', platform: 'Spotify', url: '#' },
    { id: 4, title: 'Trap Nation', platform: 'Spotify', url: '#' },
    { id: 5, title: 'R&B Smooth', platform: 'Spotify', url: '#' },
    { id: 6, title: 'EDM Bangers', platform: 'Spotify', url: '#' },
  ];

  return (
    <section id="music" className="py-24 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Koptekst GECENTREERD */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-4 neon-glow">Music</h2>
          <p className="text-xl text-gray-400">Stream my latest tracks on Spotify</p>
        </div>

        {/* Spotify met Playlist Switcher */}
        <div className="mb-8 glass rounded-2xl p-8 neon-border-subtle">
          <div className="flex items-center justify-between mb-6">
            {/* Links - Logo + Titel */}
            <div className="flex items-center gap-3">
              <Music2 className="w-8 h-8 text-purple-400" />
              <div>
                <h3 className="text-3xl font-bold neon-glow">Spotify</h3>
                <p className="text-sm text-gray-400">{spotifyPlaylists[currentPlaylist].name}</p>
              </div>
            </div>

            {/* Rechts - Playlist Switcher Bolletjes (nu 5 bolletjes) */}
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

        {/* Playlists */}
        <div className="glass rounded-2xl p-8 neon-border-subtle">
          {/* Koptekst GECENTREERD */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <ListMusic className="w-8 h-8 text-purple-400" />
              <h3 className="text-3xl font-bold neon-glow">Playlists</h3>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {playlists.map((playlist) => (
              <a
                key={playlist.id}
                href={playlist.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass rounded-xl p-4 neon-border-subtle hover:neon-border transition-all hover:scale-105"
              >
                <div className="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg mb-3 flex items-center justify-center">
                  <Music2 className="w-12 h-12 text-white" />
                </div>
                <h4 className="font-semibold text-sm mb-1 truncate">{playlist.title}</h4>
                <p className="text-xs text-gray-400">{playlist.platform}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}