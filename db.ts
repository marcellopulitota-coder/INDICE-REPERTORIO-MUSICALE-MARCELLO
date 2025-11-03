const DB_NAME = 'RepertoireDB';
const STORE_NAME = 'songsheets';
const DB_VERSION = 1;

let dbPromise: Promise<IDBDatabase> | null = null;

const getDb = (): Promise<IDBDatabase> => {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => {
        console.error("Database error: ", request.error);
        reject(new Error("Database error"));
        dbPromise = null;
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'songId' });
        }
      };
    });
  }
  return dbPromise;
};

export const getSheet = (songId: string): Promise<string | undefined> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await getDb();
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(songId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        resolve(request.result?.fileUrl);
      };
    } catch (error) {
      reject(error);
    }
  });
};

export const setSheet = (songId: string, fileUrl: string): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await getDb();
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put({ songId, fileUrl });

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    } catch (error) {
      reject(error);
    }
  });
};

export const deleteSheet = (songId: string): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const db = await getDb();
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(songId);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    } catch (error) {
      reject(error);
    }
  });
};
