import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle, AlertCircle, Download, Bot, ChevronDown, ChevronUp, Copy } from 'lucide-react';

interface ImportRecipesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (jsonData: any) => Promise<{ success: number; errors: number }>;
  loading?: boolean;
}

export function ImportRecipesModal({ isOpen, onClose, onImport, loading = false }: ImportRecipesModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [jsonContent, setJsonContent] = useState('');
  const [importResult, setImportResult] = useState<{ success: number; errors: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPromptGuide, setShowPromptGuide] = useState(false);

  if (!isOpen) return null;

  const resetState = () => {
    setJsonContent('');
    setImportResult(null);
    setError(null);
    setDragActive(false);
  };

  const copyPromptToClipboard = () => {
    const promptText = `Generate [NUMBER] gluten-free recipes from [REGION/COUNTRY] cuisine in JSON format. Each recipe must follow this EXACT structure:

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
      "nutrition": { "calories": 400, "protein": 15, "carbs": 45, "fat": 18 },
      "ingredients": [{ "item": "Ingredient", "amount": "200g", "household": "2 cups" }],
      "steps": ["Step 1 instruction (X min)", "Step 2 instruction (X min)"],
      "techniques": ["technique-1", "technique-2"]
    }
  ]
}

Requirements: ALL recipes MUST be gluten-free, realistic timing, 4-8 ingredients, clear steps, appropriate emojis, realistic nutrition.

Generate recipes for: [YOUR_SPECIFIC_REQUEST_HERE]`;

    navigator.clipboard.writeText(promptText).then(() => {
      alert('✅ Prompt copiado al portapapeles!');
    }).catch(() => {
      alert('❌ Error al copiar. Intenta seleccionar y copiar manualmente.');
    });
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
      setError('Por favor selecciona un archivo JSON válido');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        setJsonContent(content);
        setError(null);
      } catch (err) {
        setError('Error al leer el archivo');
      }
    };
    reader.readAsText(file);
  };

  const validateJson = (content: string) => {
    try {
      const data = JSON.parse(content);
      
      if (!data.recipes || !Array.isArray(data.recipes)) {
        throw new Error('El JSON debe contener un array "recipes"');
      }

      if (data.recipes.length === 0) {
        throw new Error('No se encontraron recetas en el archivo');
      }

      // Validate first recipe structure
      const firstRecipe = data.recipes[0];
      const requiredFields = ['name', 'country', 'region', 'time', 'servings', 'ingredients', 'steps'];
      
      for (const field of requiredFields) {
        if (!(field in firstRecipe)) {
          throw new Error(`Campo requerido faltante: ${field}`);
        }
      }

      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'JSON inválido');
    }
  };

  const handleImport = async () => {
    try {
      setError(null);
      const data = validateJson(jsonContent);
      const result = await onImport(data);
      setImportResult(result);
      
      if (result.success > 0) {
        // Clear content on successful import
        setJsonContent('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al importar recetas');
    }
  };


  const downloadSampleJson = () => {
    const sampleData = {
      recipes: [
        {
          id: "sample-1",
          name: "Pasta Carbonara Sin Gluten",
          region: "Europe",
          country: "Italia", 
          time: 25,
          servings: 4,
          glutenFree: true,
          image: "🍝",
          difficulty: "Easy",
          nutrition: {
            calories: 450,
            protein: 18,
            carbs: 35,
            fat: 25
          },
          ingredients: [
            {
              item: "Pasta sin gluten",
              amount: "400g",
              household: "4 tazas"
            },
            {
              item: "Huevos",
              amount: "3 unidades",
              household: "3 huevos"
            },
            {
              item: "Queso parmesano",
              amount: "100g",
              household: "1 taza rallada"
            },
            {
              item: "Panceta",
              amount: "150g",
              household: "6 lonchas"
            }
          ],
          steps: [
            "Hervir agua con sal y cocinar la pasta según instrucciones del paquete",
            "Mientras tanto, cortar la panceta en cubitos pequeños",
            "Batir los huevos con el queso parmesano rallado en un bol",
            "Freír la panceta hasta que esté dorada y crujiente",
            "Escurrir la pasta reservando un poco del agua de cocción",
            "Mezclar la pasta caliente con los huevos y queso, añadir panceta",
            "Agregar agua de pasta si es necesario para crear una salsa cremosa",
            "Servir inmediatamente con más queso y pimienta negra"
          ],
          techniques: ["pasta-cooking", "emulsion"]
        }
      ]
    };

    const blob = new Blob([JSON.stringify(sampleData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-recipes.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between rounded-t-xl">
          <h2 className="text-2xl font-bold text-gray-900">Importar Recetas desde JSON</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            disabled={loading}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">📋 Instrucciones</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Arrastra un archivo JSON o selecciónalo manualmente</li>
              <li>• El archivo debe tener la estructura: <code>{"{"} "recipes": [...] {"}"}</code></li>
              <li>• Cada receta debe incluir campos obligatorios: name, country, region, time, servings, ingredients, steps</li>
              <li>• Las regiones pueden ser: Europa/Europe, América/America, Oriental/Asia</li>
              <li>• Las dificultades: Fácil/Easy, Medio/Medium, Difícil/Hard</li>
              <li>• Se omitirán automáticamente las recetas duplicadas</li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                onClick={downloadSampleJson}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                <Download className="h-4 w-4" />
                Descargar ejemplo de formato JSON
              </button>
              <button
                onClick={() => setShowPromptGuide(!showPromptGuide)}
                className="flex items-center gap-2 text-purple-600 hover:text-purple-700 text-sm font-medium"
              >
                <Bot className="h-4 w-4" />
                {showPromptGuide ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                Prompt para generar con IA
              </button>
            </div>
          </div>

          {/* AI Prompt Guide */}
          {showPromptGuide && (
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <h3 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                <Bot className="h-5 w-5" />
                🤖 Guía para Generar Recetas con IA
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="bg-white rounded p-3 border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-purple-800">📝 Prompt para copiar y pegar:</h4>
                    <button
                      onClick={copyPromptToClipboard}
                      className="flex items-center gap-1 px-2 py-1 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded text-xs transition-colors"
                    >
                      <Copy className="h-3 w-3" />
                      Copiar
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded p-2 font-mono text-xs select-text">
                    <p className="mb-2 select-text">Generate [NUMBER] gluten-free recipes from [REGION/COUNTRY] cuisine in JSON format. Each recipe must follow this EXACT structure:</p>
                    <pre className="text-xs whitespace-pre-wrap select-text">{`{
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
      "nutrition": { "calories": 400, "protein": 15, "carbs": 45, "fat": 18 },
      "ingredients": [{ "item": "Ingredient", "amount": "200g", "household": "2 cups" }],
      "steps": ["Step 1 instruction (X min)", "Step 2 instruction (X min)"],
      "techniques": ["technique-1", "technique-2"]
    }
  ]
}`}</pre>
                    <p className="mt-2 select-text">Requirements: ALL recipes MUST be gluten-free, realistic timing, 4-8 ingredients, clear steps, appropriate emojis, realistic nutrition.</p>
                    <p className="mt-1 select-text"><strong>Generate recipes for: [YOUR_SPECIFIC_REQUEST_HERE]</strong></p>
                  </div>
                </div>

                <div className="bg-white rounded p-3 border">
                  <h4 className="font-medium text-purple-800 mb-2">💡 Ejemplos de uso:</h4>
                  <ul className="text-purple-700 space-y-1">
                    <li>• "Traditional Italian pasta dishes for dinner parties"</li>
                    <li>• "Quick Asian stir-fries for weeknight dinners"</li>
                    <li>• "Mexican comfort foods that are family-friendly"</li>
                    <li>• "French desserts adapted for gluten-free diet"</li>
                  </ul>
                </div>

                <div className="bg-white rounded p-3 border">
                  <h4 className="font-medium text-purple-800 mb-2">🚀 Pasos:</h4>
                  <ol className="text-purple-700 space-y-1 list-decimal list-inside">
                    <li>Copia el prompt de arriba</li>
                    <li>Reemplaza [NUMBER], [REGION/COUNTRY] y [YOUR_SPECIFIC_REQUEST_HERE]</li>
                    <li>Pégalo en ChatGPT, Claude, Gemini, etc.</li>
                    <li>Copia el JSON generado</li>
                    <li>Guárdalo como archivo .json</li>
                    <li>¡Impórtalo aquí directamente!</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* File Upload Area */}
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? 'border-blue-400 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-700 mb-2">
              Arrastra tu archivo JSON aquí
            </p>
            <p className="text-sm text-gray-500 mb-4">
              o haz clic para seleccionar
            </p>
            <input
              type="file"
              accept=".json"
              onChange={handleFileInput}
              className="hidden"
              id="file-input"
            />
            <label
              htmlFor="file-input"
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <FileText className="h-4 w-4" />
              Seleccionar archivo
            </label>
          </div>

          {/* JSON Preview */}
          {jsonContent && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contenido del archivo JSON:
              </label>
              <textarea
                value={jsonContent}
                onChange={(e) => setJsonContent(e.target.value)}
                className="w-full h-40 px-3 py-2 border border-gray-200 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Pega tu JSON aquí o selecciona un archivo..."
              />
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-50 text-red-800 rounded-lg">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Import Result */}
          {importResult && (
            <div className="flex items-center gap-3 p-4 bg-green-50 text-green-800 rounded-lg">
              <CheckCircle className="h-5 w-5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium">¡Importación completada!</p>
                <p>
                  ✅ {importResult.success} recetas importadas exitosamente
                  {importResult.errors > 0 && (
                    <span className="text-orange-600">
                      <br />⚠️ {importResult.errors} recetas omitidas (duplicadas o con errores - ver consola para detalles)
                    </span>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t">
            <button
              onClick={handleClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              disabled={loading}
            >
              {importResult ? 'Cerrar' : 'Cancelar'}
            </button>
            {!importResult && jsonContent && (
              <button
                onClick={handleImport}
                disabled={loading || !jsonContent.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Importando...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Importar Recetas
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}