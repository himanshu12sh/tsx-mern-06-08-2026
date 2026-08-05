'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Film, Globe, Ruler, User, Weight, X } from 'lucide-react';
import { CharacterDetails } from '../types';
import { convertHeightToMeters, convertMassToKg, formatDate } from '../utils/helper';
interface CharacterModalProps {
  character: CharacterDetails | null;
  onClose: () => void;
  isLoading: boolean;
}


export default function CharacterModal({ character, onClose, isLoading }: CharacterModalProps) {
  if (!character && !isLoading) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-700"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700 px-6 py-4 rounded-t-3xl flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <User className="w-5 h-5 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                {isLoading ? 'Loading...' : character?.name}
              </h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </motion.button>
          </div>

          {isLoading ? (
            <div className="p-8 text-center">
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-gray-700 rounded w-3/4 mx-auto"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2 mx-auto"></div>
                <div className="h-4 bg-gray-700 rounded w-2/3 mx-auto"></div>
              </div>
            </div>
          ) : character ? (
            <div className="p-6 space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gray-700"
                >
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Ruler className="w-4 h-4" />
                    <span>Height</span>
                  </div>
                  <p className="text-white font-semibold text-lg">
                    {convertHeightToMeters(character.height)} m
                  </p>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gray-700"
                >
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Weight className="w-4 h-4" />
                    <span>Mass</span>
                  </div>
                  <p className="text-white font-semibold text-lg">
                    {convertMassToKg(character.mass)} kg
                  </p>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gray-700"
                >
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>Birth Year</span>
                  </div>
                  <p className="text-white font-semibold text-lg">
                    {character.birth_year || 'Unknown'}
                  </p>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gray-700"
                >
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Film className="w-4 h-4" />
                    <span>Films</span>
                  </div>
                  <p className="text-white font-semibold text-lg">
                    {character.filmCount || 0}
                  </p>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-gray-700 col-span-2 md:col-span-1"
                >
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>Date Added</span>
                  </div>
                  <p className="text-white font-semibold text-lg">
                    {formatDate(character.created)}
                  </p>
                </motion.div>
              </div>

              {/* Homeworld Section */}
              {character.homeworldData && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="border-t border-gray-700 pt-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="w-5 h-5 text-blue-400" />
                    <h3 className="text-xl font-semibold text-white">Homeworld</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
                      <p className="text-gray-400 text-xs uppercase tracking-wider">Name</p>
                      <p className="text-white font-medium mt-1">{character.homeworldData.name}</p>
                    </div>
                    <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
                      <p className="text-gray-400 text-xs uppercase tracking-wider">Terrain</p>
                      <p className="text-white font-medium mt-1">{character.homeworldData.terrain || 'Unknown'}</p>
                    </div>
                    <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
                      <p className="text-gray-400 text-xs uppercase tracking-wider">Climate</p>
                      <p className="text-white font-medium mt-1">{character.homeworldData.climate || 'Unknown'}</p>
                    </div>
                    <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700">
                      <p className="text-gray-400 text-xs uppercase tracking-wider">Residents</p>
                      <p className="text-white font-medium mt-1">{character.homeworldData.residents?.length || 0}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ) : null}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}