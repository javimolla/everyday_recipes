import React, { useState } from 'react';
import { X, ChefHat, Search } from 'lucide-react';
import { techniques } from '../data/techniques';

interface TechniquesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TechniquesModal({ isOpen, onClose }: TechniquesModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  if (!isOpen) return null;

  const filteredTechniques = techniques.filter(technique => {
    const matchesSearch = technique.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         technique.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || technique.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const categories = ['Preparación', 'Cocción', 'Presentación'];
  const categoryColors = {
    'Preparación': 'bg-blue-100 text-blue-800',
    'Cocción': 'bg-orange-100 text-orange-800',
    'Presentación': 'bg-green-100 text-green-800'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between rounded-t-xl">
          <div className="flex items-center gap-3">
            <ChefHat className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Biblioteca de Técnicas Culinarias</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Search and Filters */}
        <div className="p-6 border-b bg-gray-50">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar técnicas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Todas las categorías</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTechniques.map(technique => (
              <div key={technique.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow h-auto">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 flex-1 mr-2">
                    {technique.name}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[technique.category]} whitespace-nowrap flex-shrink-0`}>
                    {technique.category}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {technique.description}
                </p>
              </div>
            ))}
          </div>

          {filteredTechniques.length === 0 && (
            <div className="text-center py-12">
              <ChefHat className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No se encontraron técnicas con esos criterios.</p>
            </div>
          )}

          {/* Summary Info */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-900">📚 Sobre las Técnicas Culinarias</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-blue-600 mb-1">Preparación</div>
                <p>Técnicas previas a la cocción que optimizan sabores y texturas.</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-orange-600 mb-1">Cocción</div>
                <p>Métodos de aplicar calor para transformar los alimentos.</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="font-semibold text-green-600 mb-1">Presentación</div>
                <p>Toques finales que realzan la apariencia y sabor del plato.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}