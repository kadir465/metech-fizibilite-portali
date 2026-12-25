import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';

const VALID_PRODUCT_IDS = new Set(products.map((p) => p.id));

export const MAX_COMPARE_ITEMS = 4;

const STORAGE_KEY = 'metech-compare-ids';

interface CompareContextValue {
  selectedIds: string[];
  toggleCompare: (id: string) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  isSelected: (id: string) => boolean;
  canAddMore: boolean;
  maxItems: number;
}

const CompareContext = createContext<CompareContextValue | undefined>(undefined);

function readStoredIds(): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const unique: string[] = [];
    for (const item of parsed) {
      if (
        typeof item === 'string' &&
        item.trim().length > 0 &&
        VALID_PRODUCT_IDS.has(item) &&
        !unique.includes(item)
      ) {
        unique.push(item);
        if (unique.length >= MAX_COMPARE_ITEMS) {
          break;
        }
      }
    }
    return unique;
  } catch {
    return [];
  }
}

function writeStoredIds(ids: string[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Depolama kotası veya gizli mod kısıtlamalarında sessizce devam edilir.
  }
}

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => readStoredIds());

  useEffect(() => {
    writeStoredIds(selectedIds);
  }, [selectedIds]);

  const toggleCompare = useCallback((id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        return prev;
      }
      return [...prev, id];
    });
  }, []);

  const removeCompare = useCallback((id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setSelectedIds([]);
  }, []);

  const isSelected = useCallback(
    (id: string) => selectedIds.includes(id),
    [selectedIds]
  );

  const value = useMemo<CompareContextValue>(
    () => ({
      selectedIds,
      toggleCompare,
      removeCompare,
      clearCompare,
      isSelected,
      canAddMore: selectedIds.length < MAX_COMPARE_ITEMS,
      maxItems: MAX_COMPARE_ITEMS,
    }),
    [selectedIds, toggleCompare, removeCompare, clearCompare, isSelected]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
};

export function useCompare(): CompareContextValue {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
