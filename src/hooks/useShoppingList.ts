import { useLocalStorage } from './useLocalStorage';

export interface ShoppingItem {
  id: string;
  item: string;
  amount: string;
  purchased: boolean;
  recipeSource?: string;
}

export function useShoppingList() {
  const [items, setItems] = useLocalStorage<ShoppingItem[]>('shopping-list', []);

  const addItem = (item: string, amount: string, recipeSource?: string) => {
    const newItem: ShoppingItem = {
      id: `${Date.now()}-${Math.random()}`,
      item,
      amount,
      purchased: false,
      recipeSource
    };

    setItems(prevItems => {
      // Check if exact same item from same recipe exists and combine amounts
      const existingItemIndex = prevItems.findIndex(existing => 
        existing.item.toLowerCase() === item.toLowerCase() && 
        !existing.purchased &&
        existing.recipeSource === recipeSource
      );

      if (existingItemIndex >= 0) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          amount: `${updatedItems[existingItemIndex].amount} + ${amount}`
        };
        return updatedItems;
      }

      return [...prevItems, newItem];
    });
  };

  const togglePurchased = (id: string) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const clearPurchased = () => {
    setItems(prevItems => prevItems.filter(item => !item.purchased));
  };

  const clearAll = () => {
    setItems([]);
  };

  return {
    items,
    addItem,
    togglePurchased,
    removeItem,
    clearPurchased,
    clearAll
  };
}