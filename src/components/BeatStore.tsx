import { useState, useEffect } from 'react';
import { Search, Filter, Grid3x3, List, Play, Pause, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  
  const BEATS_PER_PAGE = 8;

  useEffect(() => {
    loadBeats();
  }, []);

  useEffect(() => {
    const applyFilters = async () => {
      await filterBeats();
      setCurrentPage(0); // Reset to first page when filters change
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

  // Pagination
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

        {/* Search Bar + Filters + View Toggle */}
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
          <div className="flex justify-center items-center flex-1">
            <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin neon-border"></div>
          </div>
        ) : filteredBeats.length === 0 ? (
          <div className="text-center flex-1 flex items-center justify-center">
            <p className="text-2xl text-gray-400">No beats found matching your criteria</p>
          </div>
        ) : viewMode === 'list' ? (
          /* LIST VIEW - Max 8 beats */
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
          /* GRID VIEW - 2 beats onder elkaar, zelfde hoogte als lijst */
          <div className="grid grid-cols-2 gap-4 flex-1">
            {currentBeats.map((beat) => (
              <div
                key={beat.id}
                className="glass rounded-xl overflow-hidden hover:scale-[1.02] transition-all group flex flex-col"
              >
                <div className="relative aspect-video">
                  <img
                    src={beat.cover_url}
                    alt={beat.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setPlayingId(playingId === beat.id ? null : beat.id)}
                    className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {playingId === beat.id ? (
                      <Pause className="w-16 h-16 text-white" fill="currentColor" />
                    ) : (
                      <Play className="w-16 h-16 text-white ml-2" fill="currentColor" />
                    )}
                  </button>
                  {beat.featured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                      ⭐ FEATURED
                    </div>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-1 text-purple-200 truncate">{beat.title}</h3>
                  <p className="text-gray-400 text-sm mb-3 truncate">{beat.artist}</p>

                  <div className="flex gap-2 mb-3">
                    <span className="px-2 py-1 bg-purple-900/30 rounded-full text-xs">
                      {beat.bpm} BPM
                    </span>
                    <span className="px-2 py-1 bg-purple-900/30 rounded-full text-xs">
                      {beat.key}
                    </span>
                    <span className="px-2 py-1 bg-purple-900/30 rounded-full text-xs">
                      {beat.genre}
                    </span>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-2xl font-black text-purple-400">
                      €{beat.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => onAddToCart(beat, 'basic')}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110 flex items-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span className="text-sm font-bold">Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {filteredBeats.length > BEATS_PER_PAGE && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 0}
              className="p-3 glass rounded-full hover:bg-purple-600/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              title="Previous page"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <span className="text-gray-400">
              Page {currentPage + 1} of {totalPages}
            </span>

            <button
              onClick={goToNextPage}
              disabled={currentPage >= totalPages - 1}
              className="p-3 glass rounded-full hover:bg-purple-600/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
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