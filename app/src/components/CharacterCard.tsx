'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Character } from '../types';
import { getRandomImage, getSpeciesColor, getSpeciesNameFromUrl } from '../utils/helper';
import { useEffect, useState } from 'react';

interface CharacterCardProps {
  character: Character;
  onClick: (character: Character) => void;
  index: number;
    refreshKey?: number;
}




export default function CharacterCard({ character, onClick, index, refreshKey = 0 }: CharacterCardProps) {
  const speciesColor = getSpeciesColor(character.species);
  const [imageUrl, setImageUrl] = useState('');
  const [imageLoading, setImageLoading] = useState(true);

  const getSpeciesName = () => {
    if (!character.species || character.species.length === 0) return 'Unknown';
    return getSpeciesNameFromUrl(character.species[0]);
  };

  // Generate random image on mount and when refreshKey changes
  useEffect(() => {
    setImageLoading(true);
    
    // Option 1: Using seed with timestamp - changes every minute
    const seed = index + Math.floor(Date.now() / 60000) + refreshKey;
    const newImageUrl = `https://picsum.photos/seed/${seed}/300/400`;
    
   
    setImageUrl(newImageUrl);
  }, [index, refreshKey]);

  // If image URL is not set yet, show loading state
  if (!imageUrl) {
    return (
      <div className="rounded-2xl overflow-hidden shadow-2xl bg-gray-800 h-64 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.05,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.08,
        rotate: 3,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
      className="cursor-pointer rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 relative group"
      style={{ backgroundColor: speciesColor }}
      onClick={() => onClick(character)}
    >
      <div className="relative h-64 w-full">
        {/* Image with loading state */}
        {imageLoading && (
          <div className="absolute inset-0 bg-gray-800 animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        <Image
          src={imageUrl}
          alt={character.name || 'Character'}
          fill
          className={`object-cover transition-transform duration-500 group-hover:scale-110 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={index < 6}
          unoptimized // Required for dynamic external images
          onLoadingComplete={() => setImageLoading(false)}
          onError={(e) => {
            // Fallback if image fails to load
            setImageLoading(false);
            const target = e.target as HTMLImageElement;
            target.src = `https://picsum.photos/seed/${character.name || index}/300/400`;
          }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Glow effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-white/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <motion.h3 
            className="text-white text-xl font-bold truncate mb-1"
            whileHover={{ scale: 1.05 }}
          >
            {character.name || 'Unknown'}
          </motion.h3>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full text-white text-xs">
              Species: {getSpeciesName()}
            </span>
            <span className="px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full text-white text-xs">
              {character.gender || 'Unknown'}
            </span>
          </div>
        </div>
      </div>
      
      {/* Hover indicator - eye icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ opacity: 1, scale: 1 }}
        className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-full p-2"
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      </motion.div>
      
      {/* Species color indicator */}
      <div className="absolute top-3 left-3 w-3 h-3 rounded-full bg-white/50 backdrop-blur-sm border border-white/20"></div>
    </motion.div>
  );
}