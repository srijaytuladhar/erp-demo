import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  private getId(item: any): any {
    return item.userid !== undefined ? item.userid : item.id;
  }

  getAll<T>(key: string): T[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  getById<T>(key: string, id: string | number): T | undefined {
    const items = this.getAll<any>(key);
    // Use loose equality to match "1" == 1
    return items.find(item => this.getId(item) == id);
  }

  create<T>(key: string, data: any): T {
    const items = this.getAll<any>(key);
    const idKey = data.userid !== undefined || key === 'users' ? 'userid' : 'id';
    
    if (data[idKey] === undefined || data[idKey] === null) {
      const maxId = items.reduce((max, item) => {
        const itemId = this.getId(item);
        return (Number(itemId) > max ? Number(itemId) : max);
      }, 0);
      data[idKey] = maxId + 1;
    }
    const newItems = [...items, data];
    localStorage.setItem(key, JSON.stringify(newItems));
    return data as T;
  }

  update<T>(key: string, id: string | number, data: any): T {
    const items = this.getAll<any>(key);
    const index = items.findIndex(item => this.getId(item) === id);
    if (index !== -1) {
      const updatedItem = { ...items[index], ...data };
      const newItems = [...items];
      newItems[index] = updatedItem;
      localStorage.setItem(key, JSON.stringify(newItems));
      return updatedItem as T;
    }
    throw new Error(`Item with id ${id} not found in ${key}`);
  }

  delete(key: string, id: string | number): void {
    const items = this.getAll<any>(key);
    const newItems = items.filter(item => this.getId(item) !== id);
    localStorage.setItem(key, JSON.stringify(newItems));
  }

  setAll<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }
}
