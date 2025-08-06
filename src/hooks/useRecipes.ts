import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Recipe } from '../data/recipes'
import { DatabaseRecipe, NewRecipe } from '../types/database'
import { recipes as localRecipes } from '../data/recipes'

// JSON import format interface
interface ImportRecipe {
  id?: number | string
  name: string
  region: string
  country: string
  time: number
  servings: number
  glutenFree: boolean
  image: string
  difficulty: string
  nutrition?: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
  ingredients: Array<{
    item: string
    amount: string
    household: string
  }>
  steps: string[]
  techniques: string[]
}

// Convert imported recipe to NewRecipe format
function convertImportedRecipe(importedRecipe: ImportRecipe): NewRecipe {
  // Map old Spanish values to new English values
  const mapRegion = (region: string): 'Europe' | 'America' | 'Asia' => {
    switch (region.toLowerCase()) {
      case 'europa': case 'europe': return 'Europe'
      case 'américa': case 'america': return 'America' 
      case 'oriental': case 'asia': return 'Asia'
      default: return 'Europe'
    }
  }

  const mapDifficulty = (difficulty: string): 'Easy' | 'Medium' | 'Hard' => {
    switch (difficulty.toLowerCase()) {
      case 'fácil': case 'easy': return 'Easy'
      case 'medio': case 'medium': return 'Medium'
      case 'difícil': case 'hard': return 'Hard'
      default: return 'Easy'
    }
  }

  return {
    name: importedRecipe.name,
    country: importedRecipe.country,
    region: mapRegion(importedRecipe.region),
    time: importedRecipe.time,
    servings: importedRecipe.servings,
    gluten_free: importedRecipe.glutenFree,
    image: importedRecipe.image,
    ingredients: importedRecipe.ingredients.map(ing => ({
      item: ing.item,
      amount: ing.amount
    })),
    instructions: importedRecipe.steps,
    techniques: importedRecipe.techniques || [],
    difficulty: mapDifficulty(importedRecipe.difficulty)
  }
}

// Convert database recipe to app recipe format
function convertDatabaseRecipe(dbRecipe: DatabaseRecipe): Recipe {
  return {
    id: dbRecipe.id,
    name: dbRecipe.name,
    region: dbRecipe.region,
    country: dbRecipe.country,
    time: dbRecipe.time,
    servings: dbRecipe.servings,
    glutenFree: dbRecipe.gluten_free,
    image: dbRecipe.image || '🍽️',
    difficulty: dbRecipe.difficulty,
    nutrition: {
      calories: 0, // Default values for user recipes
      protein: 0,
      carbs: 0,
      fat: 0
    },
    ingredients: dbRecipe.ingredients.map(ing => ({
      ...ing,
      household: ing.amount // Use amount as household measure for simplicity
    })),
    instructions: dbRecipe.instructions,
    techniques: dbRecipe.techniques || [],
    isUserCreated: dbRecipe.is_user_created
  }
}

// Convert app recipe to database format
function convertToNewRecipe(recipe: Partial<Recipe>): NewRecipe {
  return {
    name: recipe.name!,
    country: recipe.country!,
    region: recipe.region!,
    time: recipe.time!,
    servings: recipe.servings!,
    gluten_free: recipe.glutenFree ?? true,
    image: recipe.image,
    ingredients: recipe.ingredients!.map(ing => ({
      item: ing.item,
      amount: ing.amount
    })),
    instructions: recipe.instructions!,
    techniques: recipe.techniques || [],
    difficulty: recipe.difficulty!
  }
}

export function useRecipes() {
  const [userRecipes, setUserRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Combine local recipes with user recipes
  const allRecipes = [...localRecipes, ...userRecipes]

  // Fetch user-created recipes from Supabase
  const fetchUserRecipes = async () => {
    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .eq('is_user_created', true)
        .order('created_at', { ascending: false })

      if (error) throw error

      const convertedRecipes = data.map(convertDatabaseRecipe)
      setUserRecipes(convertedRecipes)
    } catch (err) {
      console.error('Error fetching user recipes:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch recipes')
    } finally {
      setLoading(false)
    }
  }

  // Add new recipe
  const addRecipe = async (recipe: Partial<Recipe>): Promise<Recipe | null> => {
    try {
      setLoading(true)
      setError(null)

      const newRecipe = convertToNewRecipe(recipe)

      const { data, error } = await supabase
        .from('recipes')
        .insert([newRecipe])
        .select()
        .single()

      if (error) throw error

      const convertedRecipe = convertDatabaseRecipe(data)
      setUserRecipes(prev => [convertedRecipe, ...prev])
      return convertedRecipe
    } catch (err) {
      console.error('Error adding recipe:', err)
      setError(err instanceof Error ? err.message : 'Failed to add recipe')
      return null
    } finally {
      setLoading(false)
    }
  }

  // Update recipe
  const updateRecipe = async (id: string, updates: Partial<Recipe>): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)

      const updateData = convertToNewRecipe(updates)

      const { error } = await supabase
        .from('recipes')
        .update(updateData)
        .eq('id', id)

      if (error) throw error

      // Update local state
      setUserRecipes(prev => 
        prev.map(recipe => 
          recipe.id === id ? { ...recipe, ...updates } : recipe
        )
      )
      return true
    } catch (err) {
      console.error('Error updating recipe:', err)
      setError(err instanceof Error ? err.message : 'Failed to update recipe')
      return false
    } finally {
      setLoading(false)
    }
  }

  // Delete recipe
  const deleteRecipe = async (id: string): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)

      const { error } = await supabase
        .from('recipes')
        .delete()
        .eq('id', id)

      if (error) throw error

      // Update local state
      setUserRecipes(prev => prev.filter(recipe => recipe.id !== id))
      return true
    } catch (err) {
      console.error('Error deleting recipe:', err)
      setError(err instanceof Error ? err.message : 'Failed to delete recipe')
      return false
    } finally {
      setLoading(false)
    }
  }

  // Initialize on mount
  useEffect(() => {
    fetchUserRecipes()
  }, [])

  // Import recipes from JSON
  const importRecipes = async (jsonData: { recipes: ImportRecipe[] }): Promise<{ success: number; errors: number }> => {
    try {
      setLoading(true)
      setError(null)

      let successCount = 0
      let errorCount = 0

      // Get existing recipe names to prevent duplicates
      const { data: existingRecipes, error: fetchError } = await supabase
        .from('recipes')
        .select('name')

      if (fetchError) throw fetchError

      const existingNames = new Set(existingRecipes?.map(r => r.name.toLowerCase()) || [])
      
      // Also check local recipes for duplicates
      const localNames = new Set(localRecipes.map(r => r.name.toLowerCase()))

      for (const importedRecipe of jsonData.recipes) {
        try {
          const recipeName = importedRecipe.name.toLowerCase()
          
          // Skip if recipe already exists
          if (existingNames.has(recipeName) || localNames.has(recipeName)) {
            console.log('Skipping duplicate recipe:', importedRecipe.name)
            errorCount++
            continue
          }

          const newRecipe = convertImportedRecipe(importedRecipe)
          
          const { error } = await supabase
            .from('recipes')
            .insert([newRecipe])

          if (error) throw error
          
          // Add to existing names to prevent duplicates within the same import
          existingNames.add(recipeName)
          successCount++
        } catch (err) {
          console.error('Error importing recipe:', importedRecipe.name, err)
          errorCount++
        }
      }

      // Refresh the recipes list
      await fetchUserRecipes()
      
      return { success: successCount, errors: errorCount }
    } catch (err) {
      console.error('Error in bulk import:', err)
      setError(err instanceof Error ? err.message : 'Failed to import recipes')
      return { success: 0, errors: jsonData.recipes.length }
    } finally {
      setLoading(false)
    }
  }

  return {
    recipes: allRecipes,
    userRecipes,
    loading,
    error,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    importRecipes,
    refreshRecipes: fetchUserRecipes
  }
}