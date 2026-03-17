import { LocalStorageService } from './service/local-storage.service';
import { seedLocalStorage } from './service/mock-data';

export function appInitializer(storageService: LocalStorageService): () => Promise<void> {
  return () => {
    return new Promise((resolve) => {
      console.log('🔥 App initializer running before everything...');
      // Simulate some async task
      setTimeout(() => {
        seedLocalStorage(storageService);
        resolve();
      }, 500);
    });
  };
}