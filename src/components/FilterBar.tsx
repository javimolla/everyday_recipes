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
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Buscar recetas..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>

        <div className="flex gap-2 flex-wrap sm:flex-nowrap">
          {/* Region Filter */}
          <div className="relative flex-1 sm:flex-none">
            <select
              value={selectedRegion}
              onChange={(e) => onRegionChange(e.target.value)}
              className="w-full sm:w-auto pl-3 pr-8 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white text-sm min-w-[110px]"
            >
              <option value="">Regiones</option>
              <option value="Europa">Europa</option>
              <option value="América">América</option>
              <option value="Oriental">Oriental</option>
            </select>
          </div>

          {/* Time Filter */}
          <div className="relative flex-1 sm:flex-none">
            <select
              value={selectedTime}
              onChange={(e) => onTimeChange(e.target.value)}
              className="w-full sm:w-auto pl-3 pr-8 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white text-sm min-w-[100px]"
            >
              <option value="">Tiempo</option>
              <option value="15">≤ 15min</option>
              <option value="30">≤ 30min</option>
              <option value="45">≤ 45min</option>
              <option value="60">≤ 60min</option>
            </select>
          </div>

          {/* Gluten Free Toggle */}
          <button
            onClick={onGlutenFreeToggle}
            className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-md font-medium transition-all text-sm whitespace-nowrap ${
              glutenFreeOnly
                ? 'bg-green-100 text-green-800 border border-green-200'
                : 'bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200'
            }`}
          >
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">Sin gluten</span>
          </button>
        </div>
      </div>
    </div>
  );
}