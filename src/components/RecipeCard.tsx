import React from 'react';
import { Clock, Users, ChefHat, MapPin, Trash2 } from 'lucide-react';
import { Recipe } from '../data/recipes';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
  onDelete?: (id: string) => void;
}

export function RecipeCard({ recipe, onClick, onDelete }: RecipeCardProps) {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800'
  };

  const regionColors = {
    Europe: 'bg-blue-100 text-blue-800',
    America: 'bg-orange-100 text-orange-800',
    Asia: 'bg-purple-100 text-purple-800'
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    if (onDelete && recipe.isUserCreated) {
      if (window.confirm('¿Estás seguro de que quieres eliminar esta receta?')) {
        onDelete(recipe.id);
      }
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 overflow-hidden relative group"
      onClick={onClick}
    >
      {/* Delete button for user-created recipes */}
      {recipe.isUserCreated && onDelete && (
        <button
          onClick={handleDeleteClick}
          className="absolute top-3 right-3 p-2 bg-red-100 text-red-600 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-200 transition-all z-10"
          title="Eliminar receta"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-4xl">{recipe.image}</span>
          <div className="flex gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${regionColors[recipe.region]}`}>
              {recipe.region}
            </span>
            {recipe.glutenFree && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Sin Gluten
              </span>
            )}
          </div>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
          {recipe.name}
        </h3>

        <div className="flex items-center gap-1 text-gray-600 mb-4">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">{recipe.country}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{recipe.time} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{recipe.servings} personas</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="h-4 w-4" />
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[recipe.difficulty]}`}>
              {recipe.difficulty}
            </span>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-xs text-gray-500 mb-1">Por porción</div>
          <div className="text-sm font-medium text-gray-900">
            {recipe.nutrition.calories} kcal
          </div>
          <div className="text-xs text-gray-600 mt-1">
            P:{recipe.nutrition.protein}g • C:{recipe.nutrition.carbs}g • G:{recipe.nutrition.fat}g
          </div>
        </div>
      </div>
    </div>
  );
}