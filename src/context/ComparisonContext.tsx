import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import { toast } from '@/hooks/use-toast';

interface ComparisonContextValue {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  isInComparison: (productId: string) => boolean;
  maxItems: number;
}

const ComparisonContext = createContext<ComparisonContextValue | undefined>(undefined);

const COMPARISON_STORAGE_KEY = 'cogowy_comparison';
const MAX_COMPARISON_ITEMS = 4;

export const ComparisonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Product[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(COMPARISON_STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load comparison from localStorage:', error);
      }
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem(COMPARISON_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product) => {
    if (items.length >= MAX_COMPARISON_ITEMS) {
      toast({
        title: 'Максимум товаров для сравнения',
        description: `Можно сравнивать до ${MAX_COMPARISON_ITEMS} товаров`,
        variant: 'destructive',
      });
      return;
    }

    if (items.some((item) => item.id === product.id)) {
      toast({
        title: 'Товар уже в сравнении',
      });
      return;
    }

    setItems((prev) => [...prev, product]);
    toast({
      title: 'Добавлено к сравнению',
      description: product.title,
    });
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
    toast({
      title: 'Удалено из сравнения',
    });
  };

  const clearAll = () => {
    setItems([]);
    toast({
      title: 'Сравнение очищено',
    });
  };

  const isInComparison = (productId: string): boolean => {
    return items.some((item) => item.id === productId);
  };

  return (
    <ComparisonContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearAll,
        isInComparison,
        maxItems: MAX_COMPARISON_ITEMS,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = (): ComparisonContextValue => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};
