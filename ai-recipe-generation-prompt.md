# 🤖 AI Recipe Generation Prompt Template

Use this prompt with any AI assistant (ChatGPT, Claude, Gemini, etc.) to generate recipes in the exact format for importing to your recipe app.

## **Prompt Template:**

```
Generate [NUMBER] gluten-free recipes from [REGION/COUNTRY] cuisine in JSON format. Each recipe must follow this EXACT structure:

{
  "recipes": [
    {
      "id": "unique-recipe-id",
      "name": "Recipe Name",
      "region": "Europe|America|Asia", 
      "country": "Country Name",
      "time": 30,
      "servings": 4,
      "glutenFree": true,
      "image": "🍽️", 
      "difficulty": "Easy|Medium|Hard",
      "nutrition": {
        "calories": 400,
        "protein": 15,
        "carbs": 45,
        "fat": 18
      },
      "ingredients": [
        {
          "item": "Ingredient name",
          "amount": "200g",
          "household": "2 cups"
        }
      ],
      "steps": [
        "Step 1 instruction with timing (X min)",
        "Step 2 instruction with timing (X min)"
      ],
      "techniques": ["technique-id-1", "technique-id-2"]
    }
  ]
}

Requirements:
- ALL recipes MUST be gluten-free
- Use realistic cooking times (15-90 minutes)
- Include 4-8 ingredients per recipe
- Steps should be clear and include timing
- Use appropriate emojis for images
- Nutrition values should be realistic
- Techniques can be: "sofrito", "coccion-arroz", "saltear", "marinar", "asar", "gratinar", "marcar", "glasear", "dorar", "guisar", "asar-plancha", etc.
- Region must be exactly: "Europe", "America", or "Asia"
- Difficulty: "Easy", "Medium", or "Hard"
- Include household measurements for ingredients

Generate recipes for: [YOUR_SPECIFIC_REQUEST_HERE]
```

## **Example Usage:**

### **For Italian Recipes:**
```
Generate 3 gluten-free recipes from Italian cuisine in JSON format. Each recipe must follow this EXACT structure:
[... rest of template ...]

Generate recipes for: Traditional Italian pasta dishes, risottos, and appetizers suitable for dinner parties.
```

### **For Asian Fusion:**
```
Generate 5 gluten-free recipes from Asian cuisine in JSON format. Each recipe must follow this EXACT structure:
[... rest of template ...]

Generate recipes for: Quick Asian stir-fries and noodle dishes perfect for weeknight dinners, focusing on fresh vegetables and bold flavors.
```

### **For Mexican Comfort Food:**
```
Generate 4 gluten-free recipes from Mexican cuisine in JSON format. Each recipe must follow this EXACT structure:
[... rest of template ...]

Generate recipes for: Authentic Mexican comfort foods like tacos, enchiladas, and rice dishes that are family-friendly and easy to make.
```

## **Available Technique IDs:**

Use these existing technique IDs in your recipes:
- `sofrito` - Perfect sauté base
- `coccion-arroz` - Rice cooking
- `saltear` - Pan sautéing  
- `marinar` - Marinating
- `asar` - Oven roasting
- `gratinar` - Gratin/broiling
- `marcar` - Searing/marking
- `glasear` - Glazing
- `dorar` - Browning
- `guisar` - Stewing
- `asar-plancha` - Grilling
- `marinar-acido` - Acid marinating
- `asar-fuego-fuerte` - High heat roasting
- `reposar-carne` - Meat resting
- `amasar` - Gluten-free kneading
- `sofreir` - Gentle sautéing
- `hornear` - Controlled baking
- `remojar` - Soaking noodles
- `saltear-wok` - Wok sautéing
- `tostar-especias` - Spice toasting
- `blanquear` - Blanching
- `cortar-uniforme` - Uniform cutting
- `preparar-pasta-especias` - Spice paste
- `coccion-lenta` - Slow cooking
- `cortar-pescado` - Fish cutting

## **Tips for Best Results:**

1. **Be Specific:** The more specific your request, the better the results
2. **Include Context:** Mention occasion, dietary needs, skill level
3. **Specify Quantity:** Ask for 2-8 recipes at a time for best quality
4. **Regional Focus:** Focus on one region/cuisine per request
5. **Copy-Paste Ready:** The AI will generate JSON you can directly import

## **After Generation:**

1. Copy the generated JSON
2. Save it as a `.json` file 
3. Use the "Importar" button in your recipe app
4. Drag & drop or select the file
5. All recipes will be imported to your Supabase database!

---

**🎯 Ready to use!** Just replace `[YOUR_SPECIFIC_REQUEST_HERE]` with what you want and paste the whole prompt into any AI assistant.