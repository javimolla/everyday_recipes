import React, { useState } from 'react';
import { X, Scale, Eye, Calculator } from 'lucide-react';
import { measurementEquivalents, commonMeasurements } from '../data/measurements';

interface MeasurementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MeasurementModal({ isOpen, onClose }: MeasurementModalProps) {
  const [activeTab, setActiveTab] = useState<'common' | 'ingredients' | 'visual'>('common');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between rounded-t-xl">
          <div className="flex items-center gap-3">
            <Scale className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Calculadora de Medidas Caseras</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('common')}
              className={`flex-1 flex items-center justify-center gap-1 px-1 py-2 rounded-md font-medium text-xs sm:text-sm transition-colors ${
                activeTab === 'common'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calculator className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">Equivalencias</span>
              <span className="sm:hidden">Equiv.</span>
            </button>
            <button
              onClick={() => setActiveTab('ingredients')}
              className={`flex-1 flex items-center justify-center gap-1 px-1 py-2 rounded-md font-medium text-xs sm:text-sm transition-colors ${
                activeTab === 'ingredients'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Scale className="h-4 w-4 flex-shrink-0" />
              <span>Ingredientes</span>
            </button>
            <button
              onClick={() => setActiveTab('visual')}
              className={`flex-1 flex items-center justify-center gap-1 px-1 py-2 rounded-md font-medium text-xs sm:text-sm transition-colors ${
                activeTab === 'visual'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Eye className="h-4 w-4 flex-shrink-0" />
              <span>Visual</span>
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Common Measurements Tab */}
          {activeTab === 'common' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Medidas de Volumen</h3>
                <div className="space-y-3">
                  {Object.entries(commonMeasurements.volume).map(([measure, equivalent]) => (
                    <div key={measure} className="bg-gray-50 rounded-lg p-3 flex justify-between items-center">
                      <span className="font-medium text-gray-900">{measure}</span>
                      <span className="text-blue-600 font-semibold">{equivalent}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Medidas de Peso</h3>
                <div className="space-y-3">
                  {Object.entries(commonMeasurements.weight).map(([measure, equivalent]) => (
                    <div key={measure} className="bg-gray-50 rounded-lg p-3 flex justify-between items-center">
                      <span className="font-medium text-gray-900">{measure}</span>
                      <span className="text-blue-600 font-semibold">{equivalent}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Ingredients Tab */}
          {activeTab === 'ingredients' && (
            <div>
              <p className="text-gray-600 mb-6">
                Cada ingrediente tiene diferente densidad. Usa esta tabla para convertir medidas sin báscula.
              </p>
              <div className="grid gap-4">
                {measurementEquivalents.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{item.ingredient}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.density === 'Ligero' ? 'bg-green-100 text-green-800' :
                        item.density === 'Medio' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {item.density}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500">1 taza de café:</span>
                        <span className="font-medium text-blue-600 ml-2">{item.cup}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">1 cucharada:</span>
                        <span className="font-medium text-blue-600 ml-2">{item.tablespoon}</span>
                      </div>
                      <div className="text-gray-600 italic">
                        {item.visualReference}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Visual References Tab */}
          {activeTab === 'visual' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Proteínas</h3>
                <div className="space-y-3">
                  {Object.entries(commonMeasurements.proteins).map(([item, weight]) => (
                    <div key={item} className="bg-blue-50 rounded-lg p-3 flex justify-between items-center">
                      <span className="font-medium text-gray-900">{item}</span>
                      <span className="text-blue-600 font-semibold">{weight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Verduras</h3>
                <div className="space-y-3">
                  {Object.entries(commonMeasurements.vegetables).map(([item, weight]) => (
                    <div key={item} className="bg-green-50 rounded-lg p-3 flex justify-between items-center">
                      <span className="font-medium text-gray-900">{item}</span>
                      <span className="text-green-600 font-semibold">{weight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tips Section */}
          <div className="mt-8 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-900">💡 Consejos para Cocinar sin Báscula</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <p className="mb-2"><strong>• Usa recipientes consistentes:</strong> Siempre la misma taza o cuchara para mejor precisión.</p>
                <p className="mb-2"><strong>• Nivela las medidas:</strong> Especialmente importante para harinas y azúcares.</p>
                <p><strong>• Ingredientes secos vs líquidos:</strong> Usa medidas específicas para cada tipo.</p>
              </div>
              <div>
                <p className="mb-2"><strong>• Prueba y ajusta:</strong> Empieza con menos cantidad, siempre puedes añadir más.</p>
                <p className="mb-2"><strong>• Temperatura ambiente:</strong> Los ingredientes fríos ocupan menos volumen.</p>
                <p><strong>• Practica:</strong> Con el tiempo desarrollarás mejor intuición para las cantidades.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}