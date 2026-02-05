import { useState, useEffect } from 'react';
import { Search, Filter, Grid3x3, List, Play, Pause, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';

interface Beat {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  key: string;
  genre: string;
  price: number;
  audio_url: string;
  artwork_url: string;
  tags: string[];
  license_basic: boolean;
  license_premium: boolean;
  license_exclusive: boolean;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

interface BeatStoreProps {
  onAddToCart: (beat: Beat, license: 'basic' | 'premium' | 'exclusive') => void;
}

// MOCK DATA - DIRECT IN COMPONENT
const MOCK_BEATS: Beat[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Jonna Rincon',
    bpm: 140,
    key: 'Am',
    genre: 'Trap',
    price: 29.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    artwork_url: 'https://images.pexels.com/photos/114820/pexels-photo-114820.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['dark', 'trap', 'atmospheric'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Purple Haze',
    artist: 'Jonna Rincon',
    bpm: 128,
    key: 'Gm',
    genre: 'Hip Hop',
    price: 39.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    artwork_url: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['chill', 'smooth', 'purple'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Neon Nights',
    artist: 'Jonna Rincon',
    bpm: 150,
    key: 'F#m',
    genre: 'Drill',
    price: 49.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    artwork_url: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['hard', 'drill', 'uk'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Studio Sessions',
    artist: 'Jonna Rincon',
    bpm: 90,
    key: 'Dm',
    genre: 'R&B',
    price: 35.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    artwork_url: 'https://images.pexels.com/photos/1933900/pexels-photo-1933900.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['smooth', 'rnb', 'melodic'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Bassline Theory',
    artist: 'Jonna Rincon',
    bpm: 174,
    key: 'Em',
    genre: 'Drum & Bass',
    price: 45.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    artwork_url: 'https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['dnb', 'liquid', 'fast'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Lost in Tokyo',
    artist: 'Jonna Rincon',
    bpm: 120,
    key: 'Cm',
    genre: 'Lo-Fi',
    price: 25.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    artwork_url: 'https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['lofi', 'chill', 'study'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'Urban Jungle',
    artist: 'Jonna Rincon',
    bpm: 135,
    key: 'Bm',
    genre: 'Trap',
    price: 32.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    artwork_url: 'https://images.pexels.com/photos/1729951/pexels-photo-1729951.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['urban', 'street', 'hard'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '8',
    title: 'Skyline Dreams',
    artist: 'Jonna Rincon',
    bpm: 110,
    key: 'E',
    genre: 'R&B',
    price: 38.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    artwork_url: 'https://images.pexels.com/photos/1089440/pexels-photo-1089440.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['smooth', 'melodic', 'romantic'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '9',
    title: 'Digital Waves',
    artist: 'Jonna Rincon',
    bpm: 145,
    key: 'A#m',
    genre: 'Trap',
    price: 42.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    artwork_url: 'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['digital', 'futuristic', 'bass'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '10',
    title: 'Moonlight Vibes',
    artist: 'Jonna Rincon',
    bpm: 95,
    key: 'F',
    genre: 'Lo-Fi',
    price: 28.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    artwork_url: 'https://images.pexels.com/photos/1820563/pexels-photo-1820563.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['chill', 'night', 'ambient'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '11',
    title: 'Fire & Ice',
    artist: 'Jonna Rincon',
    bpm: 160,
    key: 'C#m',
    genre: 'Drill',
    price: 46.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    artwork_url: 'https://images.pexels.com/photos/1629239/pexels-photo-1629239.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['hard', 'energetic', 'intense'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '12',
    title: 'Golden Hour',
    artist: 'Jonna Rincon',
    bpm: 85,
    key: 'G',
    genre: 'R&B',
    price: 36.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    artwork_url: 'https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['warm', 'sunset', 'smooth'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '13',
    title: 'Cosmic Flow',
    artist: 'Jonna Rincon',
    bpm: 132,
    key: 'Bb',
    genre: 'Hip Hop',
    price: 40.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    artwork_url: 'https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['space', 'ambient', 'hip hop'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '14',
    title: 'Velocity Rush',
    artist: 'Jonna Rincon',
    bpm: 170,
    key: 'D#m',
    genre: 'Drum & Bass',
    price: 44.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    artwork_url: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['fast', 'energy', 'dnb'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '15',
    title: 'Café Dreams',
    artist: 'Jonna Rincon',
    bpm: 100,
    key: 'Am',
    genre: 'Lo-Fi',
    price: 26.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    artwork_url: 'https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['lofi', 'coffee', 'relax'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '16',
    title: 'Street Lights',
    artist: 'Jonna Rincon',
    bpm: 138,
    key: 'Fm',
    genre: 'Hip Hop',
    price: 37.00,
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    artwork_url: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['street', 'urban', 'night'],
    license_basic: true,
    license_premium: true,
    license_exclusive: true,
    featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default function BeatStore({ onAddToCart }: BeatStoreProps) {
  const [beats] = useState<Beat[]>(MOCK_BEATS);
  const [filteredBeats, setFilteredBeats] = useState<Beat[]>(MOCK_BEATS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  
  // Lijst: 6 beats, Grid: 12 beats
  const BEATS_PER_PAGE = viewMode === 'list' ? 6 : 12;

  useEffect(() => {
    filterBeats();
  }, [searchTerm, selectedGenre]);

  // Reset page when switching view mode
  useEffect(() => {
    setCurrentPage(0);
  }, [viewMode]);

  const filterBeats = () => {
    let filtered = [...beats];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(beat => 
        beat.title.toLowerCase().includes(term) ||
        beat.genre.toLowerCase().includes(term) ||
        beat.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    if (selectedGenre !== 'All') {
      filtered = filtered.filter(beat => beat.genre === selectedGenre);
    }

    setFilteredBeats(filtered);
    setCurrentPage(0);
  };

  const genres = ['All', ...Array.from(new Set(beats.map(b => b.genre)))];

  const totalPages = Math.ceil(filteredBeats.length / BEATS_PER_PAGE);
  const currentBeats = filteredBeats.slice(
    currentPage * BEATS_PER_PAGE,
    (currentPage + 1) * BEATS_PER_PAGE
  );

  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <section id="beats" className="min-h-screen py-24 px-4 bg-transparent flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
        <div className="text-center mb-12">
          <h2 className="text-6xl font-bold mb-4 neon-glow">Beat Store</h2>
          <p className="text-xl text-gray-400">Premium beats ready for your next hit</p>
        </div>

        {/* Search + Filters */}
        <div className="mb-8 grid grid-cols-12 gap-3 items-center">
          <div className="col-span-6 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
            <input
              type="text"
              placeholder="Search beats..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 glass rounded-xl text-white placeholder-gray-500 focus:outline-none focus:neon-border transition-all"
            />
          </div>

          <div className="col-span-4 relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full pl-12 pr-4 py-4 glass rounded-xl text-white focus:outline-none focus:neon-border transition-all appearance-none cursor-pointer"
            >
              {genres.map((genre) => (
                <option key={genre} value={genre} className="bg-gray-900">
                  {genre}
                </option>
              ))}
            </select>
          </div>

          <div className="col-span-2 flex gap-2 justify-end">
            <button
              onClick={() => setViewMode('list')}
              className={`flex-1 p-4 rounded-xl transition-all ${
                viewMode === 'list'
                  ? 'bg-purple-600 text-white neon-border'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              <List className="w-5 h-5 mx-auto" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex-1 p-4 rounded-xl transition-all ${
                viewMode === 'grid'
                  ? 'bg-purple-600 text-white neon-border'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              <Grid3x3 className="w-5 h-5 mx-auto" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center flex-1">
            <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin neon-border"></div>
          </div>
        ) : filteredBeats.length === 0 ? (
          <div className="text-center flex-1 flex items-center justify-center">
            <p className="text-2xl text-gray-400">No beats found</p>
          </div>
        ) : viewMode === 'list' ? (
          <div className="space-y-2 flex-1">
            {currentBeats.map((beat, index) => (
              <div
                key={beat.id}
                className="glass hover:bg-purple-900/20 rounded-xl p-4 transition-all hover:scale-[1.02] group"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-1 text-gray-400 text-sm font-semibold">
                    {currentPage * BEATS_PER_PAGE + index + 1}
                  </div>

                  <div className="col-span-5 flex items-center gap-4">
                    <div className="relative w-16 h-16 flex-shrink-0">
                      <img
                        src={beat.artwork_url}
                        alt={beat.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <button
                        onClick={() => setPlayingId(playingId === beat.id ? null : beat.id)}
                        className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"
                      >
                        {playingId === beat.id ? (
                          <Pause className="w-6 h-6 text-white" fill="currentColor" />
                        ) : (
                          <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                        )}
                      </button>
                    </div>
                    <div className="min-w-0">
                      <p className="text-white font-semibold truncate">{beat.title}</p>
                      <p className="text-gray-400 text-sm truncate">{beat.artist}</p>
                    </div>
                  </div>

                  <div className="col-span-2 text-gray-400 text-sm truncate">
                    {beat.genre}
                  </div>

                  <div className="col-span-2 text-gray-400 text-sm">
                    {beat.bpm} BPM • {beat.key}
                  </div>

                  <div className="col-span-2 flex items-center justify-end gap-3">
                    <span className="text-xl font-bold text-purple-400">
                      €{beat.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => onAddToCart(beat, 'basic')}
                      className="p-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3 flex-1">
            {currentBeats.map((beat) => (
              <div
                key={beat.id}
                className="glass rounded-xl overflow-hidden hover:scale-[1.01] transition-all group"
              >
                <div className="grid grid-cols-12 gap-4 items-center p-4">
                  {/* Cover Image - vierkant */}
                  <div className="col-span-2 relative aspect-square">
                    <img
                      src={beat.artwork_url}
                      alt={beat.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setPlayingId(playingId === beat.id ? null : beat.id)}
                      className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"
                    >
                      {playingId === beat.id ? (
                        <Pause className="w-8 h-8 text-white" fill="currentColor" />
                      ) : (
                        <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                      )}
                    </button>
                    {beat.featured && (
                      <div className="absolute top-1 right-1 bg-purple-600 text-white px-2 py-0.5 rounded text-xs font-bold">
                        ⭐
                      </div>
                    )}
                  </div>

                  {/* Title + Artist */}
                  <div className="col-span-4">
                    <h3 className="text-base font-bold mb-1 truncate">{beat.title}</h3>
                    <p className="text-sm text-gray-400 truncate">{beat.genre}</p>
                  </div>

                  {/* BPM + Key */}
                  <div className="col-span-2 flex gap-2">
                    <span className="px-2 py-1 bg-purple-900/30 rounded text-sm">{beat.bpm}</span>
                    <span className="px-2 py-1 bg-purple-900/30 rounded text-sm">{beat.key}</span>
                  </div>

                  {/* Genre badge */}
                  <div className="col-span-2">
                    <span className="text-sm text-gray-400">{beat.genre}</span>
                  </div>

                  {/* Price + Cart */}
                  <div className="col-span-2 flex items-center justify-end gap-3">
                    <span className="text-xl font-black text-purple-400">
                      €{beat.price.toFixed(0)}
                    </span>
                    <button
                      onClick={() => onAddToCart(beat, 'basic')}
                      className="p-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination - Pijlen + Nummer */}
        {filteredBeats.length > BEATS_PER_PAGE && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 0}
              className="p-3 glass rounded-xl hover:bg-purple-600/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              title="Previous page"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <span className="text-2xl font-bold text-purple-400 px-4 min-w-[50px] text-center">
              {currentPage + 1}
            </span>

            <button
              onClick={goToNextPage}
              disabled={currentPage >= totalPages - 1}
              className="p-3 glass rounded-xl hover:bg-purple-600/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              title="Next page"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}