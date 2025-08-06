import React from 'react';
import { Clock, Users, ChefHat, MapPin } from 'lucide-react';
import { Recipe } from '../data/recipes';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  const difficultyColors = {
    Fácil: 'bg-green-100 text-green-800',
    Medio: 'bg-yellow-100 text-yellow-800',
    Difícil: 'bg-red-100 text-red-800'
  };

  const regionColors = {
    Europa: 'bg-blue-100 text-blue-800',
    América: 'bg-orange-100 text-orange-800',
    Oriental: 'bg-purple-100 text-purple-800'
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 overflow-hidden"
      onClick={onClick}
    >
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