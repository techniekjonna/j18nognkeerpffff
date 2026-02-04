import { Music2, ListMusic } from 'lucide-react';

export default function Music() {
  // Voorbeeld playlists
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
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-4 neon-glow">Music</h2>
          <p className="text-xl text-gray-400">Stream my latest tracks on Spotify</p>
        </div>

        {/* Spotify - Breed */}
        <div className="mb-8 glass rounded-2xl p-8 neon-border-subtle">
          <div className="flex items-center gap-3 mb-6">
            <Music2 className="w-8 h-8 text-purple-400" />
            <h3 className="text-3xl font-bold neon-glow">Spotify</h3>
          </div>
          <div className="rounded-xl overflow-hidden">
            <iframe
              style={{ borderRadius: '12px' }}
              src="https://open.spotify.com/embed/artist/6o3BlWTeK4EKUyByo35y6F?utm_source=generator"
              width="100%"
              height="400"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            ></iframe>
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
          <div className="flex items-center gap-3 mb-8">
            <ListMusic className="w-8 h-8 text-purple-400" />
            <h3 className="text-3xl font-bold neon-glow">Playlists</h3>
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