import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  // 1. Ленивая инициализация: читаем из localStorage только один раз при старте
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // 2. Синхронизация: каждый раз, когда storedValue меняется, сохраняем его в браузер
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Игнорируем ошибку, если хранилище переполнено или заблокировано в режиме инкогнито
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}
