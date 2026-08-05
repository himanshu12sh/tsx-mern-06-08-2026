'use client';

import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Character, CharacterDetails, FilterOptions, Planet } from './src/types';
import SearchFilters from './src/components/SearchFilters';
import CharacterCard from './src/components/CharacterCard';
import Pagination from './src/components/Pagination';
import CharacterModal from './src/components/CharacterModal';
import { motion } from 'framer-motion';
import RefreshButton from './src/components/RefreshButton';
const API_BASE_URL = process.env.NEXT_PUBLIC_API;
const ITEMS_PER_PAGE = 10;




export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    homeworld: '',
    film: '',
    species: '',
  });
  const [imageRefreshKey, setImageRefreshKey] = useState(0);
  const [isRefreshingImages, setIsRefreshingImages] = useState(false);
  
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [characterDetails, setCharacterDetails] = useState<CharacterDetails | null>(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);

  const loadCharacters = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/people/?page=${currentPage}`);
      
      if (response.data && response.data.results && Array.isArray(response.data.results)) {
        setAllCharacters(response.data.results);
        setTotalCount(response.data.count || 0);
      } else if (Array.isArray(response.data)) {
        setAllCharacters(response.data);
        setTotalCount(response.data.length);
      } else {
        setAllCharacters([]);
        setTotalCount(0);
      }
    } catch (err) {
      setError(err as Error);
      setAllCharacters([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    loadCharacters();
  }, [loadCharacters]);

  useEffect(() => {
    const charactersArray = Array.isArray(allCharacters) ? allCharacters : [];
    let filtered = [...charactersArray];

    if (searchTerm.trim()) {
      filtered = filtered.filter(character =>
        character.name?.toLowerCase().includes(searchTerm.toLowerCase().trim())
      );
    }

    if (filters.homeworld) {
      filtered = filtered.filter(character =>
        character.homeworld?.toLowerCase().includes(filters.homeworld.toLowerCase())
      );
    }

    if (filters.film) {
      filtered = filtered.filter(character =>
        character.films?.some(film => 
          film.toLowerCase().includes(filters.film.toLowerCase())
        )
      );
    }

    if (filters.species) {
      filtered = filtered.filter(character =>
        character.species?.some(species => 
          species.toLowerCase().includes(filters.species.toLowerCase())
        )
      );
    }

    setCharacters(filtered);
  }, [allCharacters, searchTerm, filters]);

  const loadCharacterDetails = async (character: Character) => {
    setSelectedCharacter(character);
    setIsDetailsLoading(true);
    
    try {
      let homeworldData: Planet | undefined;
      if (character.homeworld) {
        try {
          const response = await axios.get(character.homeworld);
          homeworldData = response.data;
        } catch (e) {
          console.error('Error fetching homeworld:', e);
        }
      }

      setCharacterDetails({
        ...character,
        homeworldData,
        filmCount: character.films?.length || 0,
      });
    } catch (e) {
      console.error('Error fetching character details:', e);
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleCharacterClick = (character: Character) => {
    loadCharacterDetails(character);
  };

  const handleCloseModal = () => {
    setSelectedCharacter(null);
    setCharacterDetails(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    loadCharacters();
  };

  // Function to refresh images
  const handleRefreshImages = async () => {
    setIsRefreshingImages(true);
    // Increment refresh key to force new images
    setImageRefreshKey(prev => prev + 1);
    // Add a small delay to show the loading state
    setTimeout(() => {
      setIsRefreshingImages(false);
    }, 500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="relative"
        >
          <div className="w-24 h-24 border-4 border-blue-400 border-t-transparent rounded-full"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🚀</span>
          </div>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-white text-lg font-medium"
        >
          Loading Star Wars characters...
        </motion.p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700 p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
        >
          <div className="text-6xl mb-4">🌌</div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">The Force is Weak Today</h2>
          <p className="text-gray-600 mb-6">
            {error.message || 'Failed to load characters. Please try again.'}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRetry}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Try Again
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (characters.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700 p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md w-full"
        >
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No Characters Found</h3>
          <p className="text-gray-500 mb-6">
            Try adjusting your search or filters to find what you're looking for.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRetry}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Refresh
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with animation */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Star Wars
            </span>
            <span className="text-white"> Characters</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Discover the heroes of a galaxy far, far away...
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <SearchFilters
            onSearch={setSearchTerm}
            onFilter={setFilters}
            filters={filters}
            searchTerm={searchTerm}
          />
        </motion.div>

        {/* Results count and Refresh button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4"
        >
          <div className="text-sm text-gray-300">
            Showing <span className="font-semibold text-white">{characters.length}</span> of{' '}
            <span className="font-semibold text-white">{totalCount}</span> characters
          </div>
          <RefreshButton 
            onRefresh={handleRefreshImages} 
            isLoading={isRefreshingImages}
          />
        </motion.div>

        {/* Character Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {characters.map((character, index) => (
            <CharacterCard
              key={`${character.url || index}-${imageRefreshKey}`}
              character={character}
              onClick={handleCharacterClick}
              index={index}
              refreshKey={imageRefreshKey}
            />
          ))}
        </div>

        {/* Pagination */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Pagination
            currentPage={currentPage}
            totalItems={totalCount}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        </motion.div>

        {/* Character Modal */}
        <CharacterModal
          character={characterDetails}
          onClose={handleCloseModal}
          isLoading={isDetailsLoading}
        />
      </div>
    </main>
  );
}