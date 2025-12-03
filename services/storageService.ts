import { DreamHistoryItem, DreamInput, InterpretationResult } from '../types';

const STORAGE_KEY = 'oneiro_dream_history';

// Helper to generate a simple unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

export const getHistory = (): DreamHistoryItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load history", e);
    return [];
  }
};

export const saveToHistory = (input: DreamInput, result: InterpretationResult): DreamHistoryItem[] => {
  const history = getHistory();
  const newItem: DreamHistoryItem = {
    id: generateId(),
    timestamp: Date.now(),
    input,
    result
  };
  // Add new item to the beginning of the array
  const updated = [newItem, ...history];
  
  // Optional: Limit history size to prevent localStorage overflow (e.g., last 50 dreams)
  const limited = updated.slice(0, 50);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limited));
  } catch (e) {
    console.error("Failed to save dream to history", e);
  }
  
  return limited;
};

export const deleteFromHistory = (id: string): DreamHistoryItem[] => {
  const history = getHistory();
  const updated = history.filter(item => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to delete dream from history", e);
  }
  return updated;
};

export const clearHistory = (): DreamHistoryItem[] => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error("Failed to clear history", e);
  }
  return [];
};
