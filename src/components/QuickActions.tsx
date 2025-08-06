import React from 'react';
import { Calculator, ChefHat, ShoppingCart, Plus, FileUp } from 'lucide-react';
import { useShoppingList } from '../hooks/useShoppingList';

interface QuickActionsProps {
  onMeasurementsClick: () => void;
  onTechniquesClick: () => void;
  onShoppingListClick: () => void;
  onAddRecipeClick: () => void;
  onImportRecipesClick: () => void;
}

export function QuickActions({ 
  onMeasurementsClick, 
  onTechniquesClick, 
  onShoppingListClick,
  onAddRecipeClick,
  onImportRecipesClick 
}: QuickActionsProps) {
  const { items } = useShoppingList();
  const pendingCount = items.filter(item => !item.purchased).length;

  return (
    <div className="flex justify-between items-center gap-4 mb-6">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onMeasurementsClick}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          <Calculator className="h-4 w-4" />
          <span className="hidden sm:inline">Calculadora</span>
        </button>
        
        <button
          onClick={onTechniquesClick}
          className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          <ChefHat className="h-4 w-4" />
          <span className="hidden sm:inline">Técnicas</span>
        </button>

        <button
          onClick={onAddRecipeClick}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Nueva Receta</span>
        </button>

        <button
          onClick={onImportRecipesClick}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          <FileUp className="h-4 w-4" />
          <span className="hidden sm:inline">Importar</span>
        </button>
      </div>
      
      <button
        onClick={onShoppingListClick}
        className="relative flex items-center justify-center bg-green-600 hover:bg-green-700 text-white w-12 h-10 rounded-lg transition-colors"
      >
        <ShoppingCart className="h-5 w-5" />
        {pendingCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
            {pendingCount}
          </span>
        )}
      </button>
    </div>
  );
}