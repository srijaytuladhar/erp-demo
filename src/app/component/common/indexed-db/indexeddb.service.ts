import { Injectable } from '@angular/core';
import { openDB, DBSchema, IDBPDatabase } from 'idb';


interface MyDB {
  pdfStore: {
    key: string;
    value: Uint8Array;
  };
}

@Injectable({
  providedIn: 'root'
})

@Injectable({ providedIn: 'root' })
export class IndexedDbService {
  private dbPromise: Promise<IDBPDatabase<MyDB>>;

  constructor() {
    this.dbPromise = openDB<MyDB>('DocusignDB', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('pdfStore')) {
          db.createObjectStore('pdfStore');
        }
      },
    });
  }

  async savePdf(key: string, data: Uint8Array): Promise<void> {
    const db = await this.dbPromise;
    await db.put('pdfStore', data, key);
  }

  async getPdf(key: string): Promise<Uint8Array | null> {
    const db = await this.dbPromise;
    return (await db.get('pdfStore', key)) || null;
  }

  async deletePdf(key: string): Promise<void> {
    const db = await this.dbPromise;
    await db.delete('pdfStore', key);
  }
}