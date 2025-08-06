import React, { useState, useMemo } from 'react';
import { RecipeCard } from './components/RecipeCard';
import { FilterBar } from './components/FilterBar';
import { RecipeModal } from './components/RecipeModal';
import { MeasurementModal } from './components/MeasurementModal';
import { TechniquesModal } from './components/TechniquesModal';
import { ShoppingListModal } from './components/ShoppingListModal';
import { AddRecipeModal } from './components/AddRecipeModal';
import { ImportRecipesModal } from './components/ImportRecipesModal';
import { QuickActions } from './components/QuickActions';
import { useRecipes } from './hooks/useRecipes';
import { ChefHat, Globe } from 'lucide-react';

function App() {
  const { recipes, loading, error, addRecipe, deleteRecipe, importRecipes } = useRecipes();
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [showTechniques, setShowTechniques] = useState(false);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [showAddRecipe, setShowAddRecipe] = useState(false);
  const [showImportRecipes, setShowImportRecipes] = useState(false);

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesSearch = searchTerm === '' || 
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.some(ing => 
          ing.item.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesRegion = selectedRegion === '' || recipe.region === selectedRegion;
      const matchesTime = selectedTime === '' || recipe.time <= parseInt(selectedTime);
      const matchesGlutenFree = !glutenFreeOnly || recipe.glutenFree;

      return matchesSearch && matchesRegion && matchesTime && matchesGlutenFree;
    });
  }, [searchTerm, selectedRegion, selectedTime, glutenFreeOnly]);

  const selectedRecipeData = selectedRecipe 
    ? recipes.find(r => r.id === selectedRecipe) 
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-orange-600 p-2 rounded-xl">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Cocina Internacional</h1>
                <p className="text-gray-600 text-sm">Recetas sin gluten del mundo</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Globe className="h-4 w-4" />
              <span>{filteredRecipes.length} recetas</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <QuickActions 
          onMeasurementsClick={() => setShowMeasurements(true)}
          onTechniquesClick={() => setShowTechniques(true)}
          onShoppingListClick={() => setShowShoppingList(true)}
          onAddRecipeClick={() => setShowAddRecipe(true)}
          onImportRecipesClick={() => setShowImportRecipes(true)}
        />

        {/* Filters */}
        <FilterBar
          searchTerm={searchTerm}
          selectedRegion={selectedRegion}
          selectedTime={selectedTime}
          glutenFreeOnly={glutenFreeOnly}
          onSearchChange={setSearchTerm}
          onRegionChange={setSelectedRegion}
          onTimeChange={setSelectedTime}
          onGlutenFreeToggle={() => setGlutenFreeOnly(!glutenFreeOnly)}
        />

        {/* Results Count */}
        {(searchTerm || selectedRegion || selectedTime || glutenFreeOnly) && (
          <div className="bg-blue-50 rounded-lg p-4 mb-8">
            <p className="text-blue-800">
              Mostrando {filteredRecipes.length} receta{filteredRecipes.length !== 1 ? 's' : ''} 
              {searchTerm && ` para "${searchTerm}"`}
              {selectedRegion && ` en ${selectedRegion}`}
              {selectedTime && ` de máximo ${selectedTime} minutos`}
              {glutenFreeOnly && ` sin gluten`}
            </p>
          </div>
        )}

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setSelectedRecipe(recipe.id)}
                onDelete={deleteRecipe}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No se encontraron recetas
            </h3>
            <p className="text-gray-600 mb-6">
              Intenta ajustar los filtros o cambiar los términos de búsqueda
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedRegion('');
                setSelectedTime('');
                setGlutenFreeOnly(false);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Limpiar filtros
            </button>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              🌍 15 recetas internacionales • ✨ Todas sin gluten • 📏 Sin báscula necesaria
            </p>
            <p className="text-sm">
              Cocina internacional adaptada para celíacos con medidas caseras fáciles
            </p>
          </div>
        </footer>
      </main>

      {/* Modals */}
      <RecipeModal
        recipe={selectedRecipeData!}
        isOpen={!!selectedRecipeData}
        onClose={() => setSelectedRecipe(null)}
      />
      
      <MeasurementModal
        isOpen={showMeasurements}
        onClose={() => setShowMeasurements(false)}
      />
      
      <TechniquesModal
        isOpen={showTechniques}
        onClose={() => setShowTechniques(false)}
      />
      
      <ShoppingListModal
        isOpen={showShoppingList}
        onClose={() => setShowShoppingList(false)}
      />

      <AddRecipeModal
        isOpen={showAddRecipe}
        onClose={() => setShowAddRecipe(false)}
        onSave={addRecipe}
        loading={loading}
      />

      <ImportRecipesModal
        isOpen={showImportRecipes}
        onClose={() => setShowImportRecipes(false)}
        onImport={importRecipes}
        loading={loading}
      />
    </div>
  );
}

export default App;