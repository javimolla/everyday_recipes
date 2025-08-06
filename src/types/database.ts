export interface DatabaseRecipe {
  id: string
  name: string
  country: string
  region: 'Europe' | 'America' | 'Asia'
  time: number
  servings: number
  gluten_free: boolean
  image: string | null
  ingredients: Array<{
    item: string
    amount: string
  }>
  instructions: string[]
  techniques: string[]
  difficulty: 'Easy' | 'Medium' | 'Hard'
  is_user_created: boolean
  created_at: string
  updated_at: string
}

export interface NewRecipe {
  name: string
  country: string
  region: 'Europe' | 'America' | 'Asia'
  time: number
  servings: number
  gluten_free: boolean
  image?: string
  ingredients: Array<{
    item: string
    amount: string
  }>
  instructions: string[]
  techniques: string[]
  difficulty: 'Easy' | 'Medium' | 'Hard'
}