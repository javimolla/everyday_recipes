import React from 'react';
import { X, ShoppingCart, Trash2, Check, Plus } from 'lucide-react';
import { useShoppingList } from '../hooks/useShoppingList';

interface ShoppingListModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShoppingListModal({ isOpen, onClose }: ShoppingListModalProps) {
  const { items, togglePurchased, removeItem, clearPurchased, clearAll } = useShoppingList();

  if (!isOpen) return null;

  const purchasedItems = items.filter(item => item.purchased);
  const pendingItems = items.filter(item => !item.purchased);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between rounded-t-xl">
          <div className="flex items-center gap-3">
            <ShoppingCart className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Lista de Compras</h2>
              <p className="text-gray-600 text-sm">
                {pendingItems.length} pendientes • {purchasedItems.length} comprados
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">Tu lista de compras está vacía</p>
              <p className="text-gray-400 text-sm">
                Añade ingredientes desde las recetas para empezar
              </p>
            </div>
          ) : (
            <>
              {/* Actions */}
              <div className="flex gap-2 mb-6">
                {purchasedItems.length > 0 && (
                  <button
                    onClick={clearPurchased}
                    className="px-4 py-2 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                  >
                    Limpiar comprados
                  </button>
                )}
                <button
                  onClick={clearAll}
                  className="px-4 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                >
                  Limpiar todo
                </button>
              </div>

              {/* Pending Items */}
              {pendingItems.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Plus className="h-5 w-5 text-orange-500" />
                    Por comprar ({pendingItems.length})
                  </h3>
                  <div className="space-y-3">
                    {pendingItems.map(item => (
                      <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => togglePurchased(item.id)}
                            className="flex-shrink-0 w-5 h-5 border-2 border-gray-300 rounded hover:border-green-500 transition-colors"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900">{item.item}</h4>
                            <p className="text-sm text-gray-600">{item.amount}</p>
                            {item.recipeSource && (
                              <p className="text-xs text-blue-600 mt-1">De: {item.recipeSource}</p>
                            )}
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="flex-shrink-0 p-1 text-red-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Purchased Items */}
              {purchasedItems.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-500" />
                    Comprados ({purchasedItems.length})
                  </h3>
                  <div className="space-y-3">
                    {purchasedItems.map(item => (
                      <div key={item.id} className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => togglePurchased(item.id)}
                            className="flex-shrink-0 w-5 h-5 bg-green-500 rounded flex items-center justify-center text-white"
                          >
                            <Check className="h-3 w-3" />
                          </button>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-600 line-through">{item.item}</h4>
                            <p className="text-sm text-gray-500 line-through">{item.amount}</p>
                            {item.recipeSource && (
                              <p className="text-xs text-gray-400 mt-1">De: {item.recipeSource}</p>
                            )}
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="flex-shrink-0 p-1 text-red-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}