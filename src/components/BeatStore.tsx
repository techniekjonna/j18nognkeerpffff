import { useState, useEffect } from 'react';
import { Search, Filter, Grid3x3, List, Play, Pause, ShoppingCart } from 'lucide-react';
import { Beat } from '../lib/types';
import { database } from '../lib/database';
import BeatCard from './BeatCard';

interface BeatStoreProps {
  onAddToCart: (beat: Beat, license: 'basic' | 'premium' | 'exclusive') => void;
}

export default function BeatStore({ onAddToCart }: BeatStoreProps) {
  const [beats, setBeats] = useState<Beat[]>([]);
  const [filteredBeats, setFilteredBeats] = useState<Beat[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list'); // STANDAARD LIJST
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    loadBeats();
  }, []);

  useEffect(() => {
    const applyFilters = async () => {
      await filterBeats();
    };
    applyFilters();
  }, [searchTerm, selectedGenre, beats]);

  const loadBeats = async () => {
    try {
      const data = await database.beats.getAll();
      const sortedData = data.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
      
      setBeats(sortedData);
      setFilteredBeats(sortedData);
    } catch (error) {
      console.error('Error loading beats:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterBeats = async () => {
    let filtered = [...beats];

    if (searchTerm) {
      filtered = await database.beats.search(searchTerm);
    }

    if (selectedGenre !== 'All') {
      filtered = await database.beats.getByGenre(selectedGenre);
      
      if (searchTerm) {
        const searchResults = await database.beats.search(searchTerm);
        filtered = filtered.filter(beat => 
          searchResults.some(searchBeat => searchBeat.id === beat.id)
        );
      }
    }

    setFilteredBeats(filtered);
  };

  const genres = ['All', ...database.utils.getGenres()];

  return (
    <section id="beats" className="py-24 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-4 neon-glow">Beat Store</h2>
          <p className="text-xl text-gray-400">Premium beats ready for your next hit</p>
        </div>

        {/* Search Bar + Filters + View Toggle - EVEN BREED ALS LIJST */}
        <div className="mb-12 grid grid-cols-12 gap-3 items-center">
          {/* Search Bar - neemt meer ruimte */}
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

          {/* Genre Filter */}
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

          {/* View Toggle Buttons - vullen de rest */}
          <div className="col-span-2 flex gap-2 justify-end">
            <button
              onClick={() => setViewMode('list')}
              className={`flex-1 p-4 rounded-xl transition-all ${
                viewMode === 'list'
                  ? 'bg-purple-600 text-white neon-border'
                  : 'glass text-gray-400 hover:text-white'
              }`}
              title="List View"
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
              title="Grid View"
            >
              <Grid3x3 className="w-5 h-5 mx-auto" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin neon-border"></div>
          </div>
        ) : filteredBeats.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No beats found matching your criteria</p>
          </div>
        ) : viewMode === 'list' ? (
          /* LIST VIEW - Spotify Style */
          <div className="space-y-2">
            {filteredBeats.map((beat, index) => (
              <div
                key={beat.id}
                className="glass hover:bg-purple-900/20 rounded-xl p-4 transition-all hover:scale-[1.02] group"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* # */}
                  <div className="col-span-1 text-gray-400 text-sm font-semibold">
                    {index + 1}
                  </div>

                  {/* Cover + Title */}
                  <div className="col-span-5 flex items-center gap-4">
                    <div className="relative w-16 h-16 flex-shrink-0">
                      <img
                        src={beat.cover_url}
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

                  {/* Genre */}
                  <div className="col-span-2 text-gray-400 text-sm truncate">
                    {beat.genre}
                  </div>

                  {/* BPM + Key */}
                  <div className="col-span-2 text-gray-400 text-sm">
                    {beat.bpm} BPM • {beat.key}
                  </div>

                  {/* Price + Add */}
                  <div className="col-span-2 flex items-center justify-end gap-3">
                    <span className="text-xl font-bold text-purple-400">
                      €{beat.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => onAddToCart(beat, 'basic')}
                      className="p-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110"
                      title="Add to cart"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* GRID VIEW - Original Cards */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredBeats.map((beat) => (
              <BeatCard key={beat.id} beat={beat} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}