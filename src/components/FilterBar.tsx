import React from 'react';
import { Search, Filter, Clock, Globe } from 'lucide-react';

interface FilterBarProps {
  searchTerm: string;
  selectedRegion: string;
  selectedTime: string;
  glutenFreeOnly: boolean;
  onSearchChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onTimeChange: (value: string) => void;
  onGlutenFreeToggle: () => void;
}

export function FilterBar({
  searchTerm,
  selectedRegion,
  selectedTime,
  glutenFreeOnly,
  onSearchChange,
  onRegionChange,
  onTimeChange,
  onGlutenFreeToggle
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Buscar recetas, países o ingredientes..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>

        {/* Region Filter */}
        <div className="relative">
          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <select
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
            className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[140px]"
          >
            <option value="">Todas las regiones</option>
            <option value="Europa">Europa</option>
            <option value="América">América</option>
            <option value="Oriental">Oriental</option>
          </select>
        </div>

        {/* Time Filter */}
        <div className="relative">
          <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <select
            value={selectedTime}
            onChange={(e) => onTimeChange(e.target.value)}
            className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[120px]"
          >
            <option value="">Cualquier tiempo</option>
            <option value="15">≤ 15 min</option>
            <option value="30">≤ 30 min</option>
            <option value="45">≤ 45 min</option>
            <option value="60">≤ 60 min</option>
          </select>
        </div>

        {/* Gluten Free Toggle */}
        <button
          onClick={onGlutenFreeToggle}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            glutenFreeOnly
              ? 'bg-green-100 text-green-800 border-2 border-green-200'
              : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200'
          }`}
        >
          <Filter className="h-4 w-4" />
          Solo sin gluten
        </button>
      </div>
    </div>
  );
}