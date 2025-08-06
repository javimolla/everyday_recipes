import React from 'react';
import { Calculator, ChefHat, ShoppingCart } from 'lucide-react';
import { useShoppingList } from '../hooks/useShoppingList';

interface QuickActionsProps {
  onMeasurementsClick: () => void;
  onTechniquesClick: () => void;
  onShoppingListClick: () => void;
}

export function QuickActions({ 
  onMeasurementsClick, 
  onTechniquesClick, 
  onShoppingListClick 
}: QuickActionsProps) {
  const { items } = useShoppingList();
  const pendingCount = items.filter(item => !item.purchased).length;

  return (
    <div className="flex flex-wrap gap-4 mb-8">
      <button
        onClick={onMeasurementsClick}
        className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-md hover:shadow-lg"
      >
        <Calculator className="h-5 w-5" />
        Calculadora de Medidas
      </button>
      
      <button
        onClick={onTechniquesClick}
        className="flex items-center gap-3 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-md hover:shadow-lg"
      >
        <ChefHat className="h-5 w-5" />
        Técnicas Culinarias
      </button>
      
      <button
        onClick={onShoppingListClick}
        className="relative flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-md hover:shadow-lg"
      >
        <ShoppingCart className="h-5 w-5" />
        Lista de Compras
        {pendingCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
            {pendingCount}
          </span>
        )}
      </button>
    </div>
  );
}