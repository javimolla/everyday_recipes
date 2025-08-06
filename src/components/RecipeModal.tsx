import React, { useState } from 'react';
import { X, Clock, Users, ChefHat, ShoppingCart, Lightbulb, Check } from 'lucide-react';
import { Recipe } from '../data/recipes';
import { techniques } from '../data/techniques';
import { useShoppingList } from '../hooks/useShoppingList';

interface RecipeModalProps {
  recipe: Recipe;
  isOpen: boolean;
  onClose: () => void;
}

export function RecipeModal({ recipe, isOpen, onClose }: RecipeModalProps) {
  const { addItem } = useShoppingList();
  const [showSuccess, setShowSuccess] = useState(false);

  if (!isOpen) return null;

  const addAllToShoppingList = () => {
    recipe.ingredients.forEach(ingredient => {
      addItem(ingredient.item, ingredient.amount, recipe.name);
    });
    
    // Show success message
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getRelatedTechniques = () => {
    return techniques.filter(technique => 
      recipe.techniques.includes(technique.id)
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between rounded-t-xl">
          <div className="flex items-center gap-4">
            <span className="text-3xl">{recipe.image}</span>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{recipe.name}</h2>
              <p className="text-gray-600">{recipe.country}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Info Bar */}
        <div className="px-6 py-4 bg-gray-50 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4 text-blue-600" />
            <span>{recipe.time} minutos</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4 text-blue-600" />
            <span>{recipe.servings} personas</span>
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="h-4 w-4 text-blue-600" />
            <span>{recipe.difficulty}</span>
          </div>
          {recipe.glutenFree && (
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
              Sin Gluten
            </span>
          )}
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Ingredients */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Ingredientes</h3>
                <button
                  onClick={addAllToShoppingList}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                    showSuccess 
                      ? 'bg-green-600 text-white hover:bg-green-700' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {showSuccess ? (
                    <>
                      <Check className="h-4 w-4" />
                      ¡Añadido!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4" />
                      Añadir a lista
                    </>
                  )}
                </button>
              </div>
              <div className="space-y-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3">
                    <div className="font-medium text-gray-900">
                      {ingredient.amount} {ingredient.item}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {ingredient.household}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Instructions */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Preparación</h3>
              <div className="space-y-4">
                {recipe.steps.map((step, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 leading-relaxed pt-1">{step}</p>
                  </div>
                ))}
              </div>

              {/* Chef's Tips */}
              {recipe.tips && (
                <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800 mb-1">Consejo del Chef</h4>
                      <p className="text-yellow-700 text-sm">{recipe.tips}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Nutrition Info */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">Información Nutricional (por porción)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-blue-600">{recipe.nutrition.calories}</div>
                <div className="text-sm text-gray-600">kcal</div>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-green-600">{recipe.nutrition.protein}g</div>
                <div className="text-sm text-gray-600">Proteínas</div>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-orange-600">{recipe.nutrition.carbs}g</div>
                <div className="text-sm text-gray-600">Carbohidratos</div>
              </div>
              <div className="bg-white rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-purple-600">{recipe.nutrition.fat}g</div>
                <div className="text-sm text-gray-600">Grasas</div>
              </div>
            </div>
          </div>

          {/* Related Techniques */}
          {getRelatedTechniques().length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Técnicas Relacionadas</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {getRelatedTechniques().map(technique => (
                  <div key={technique.id} className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">{technique.name}</h4>
                    <p className="text-sm text-gray-600">{technique.description}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full">
                      {technique.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}