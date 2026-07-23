import { WorkItem, UserProfile } from '../types/portfolio';
import { initialProjects, defaultUserProfile } from '../data/initialData';

const DB_NAME = 'WorkPortfolioDB';
const DB_VERSION = 1;
const STORE_WORK = 'work_items';
const STORE_PROFILE = 'user_profile';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_WORK)) {
        db.createObjectStore(STORE_WORK, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_PROFILE)) {
        db.createObjectStore(STORE_PROFILE, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Get all work items
export async function getAllWorkItems(): Promise<WorkItem[]> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_WORK, 'readonly');
      const store = transaction.objectStore(STORE_WORK);
      const request = store.getAll();

      request.onsuccess = async () => {
        let items: WorkItem[] = request.result || [];
        if (items.length === 0) {
          // Initialize with default sample projects
          items = initialProjects;
          await saveAllWorkItems(items);
        }
        // Sort by newest first
        items.sort((a, b) => b.createdAt - a.createdAt);
        resolve(items);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error('Error reading IndexedDB, using initial projects', err);
    return initialProjects;
  }
}

// Save single work item
export async function saveWorkItem(item: WorkItem): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_WORK, 'readwrite');
      const store = transaction.objectStore(STORE_WORK);
      const request = store.put(item);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error('Failed to save work item to IndexedDB', err);
  }
}

// Save all work items
export async function saveAllWorkItems(items: WorkItem[]): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_WORK, 'readwrite');
      const store = transaction.objectStore(STORE_WORK);
      store.clear();
      items.forEach((item) => store.put(item));

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (err) {
    console.error('Failed to save all work items to IndexedDB', err);
  }
}

// Delete work item by id
export async function deleteWorkItem(id: string): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_WORK, 'readwrite');
      const store = transaction.objectStore(STORE_WORK);
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error('Failed to delete work item from IndexedDB', err);
  }
}

// User Profile methods
export async function getUserProfile(): Promise<UserProfile> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORE_PROFILE, 'readonly');
      const store = transaction.objectStore(STORE_PROFILE);
      const request = store.get('main_profile');

      request.onsuccess = () => {
        if (request.result && request.result.data) {
          resolve(request.result.data);
        } else {
          saveUserProfile(defaultUserProfile);
          resolve(defaultUserProfile);
        }
      };
      request.onerror = () => resolve(defaultUserProfile);
    });
  } catch {
    return defaultUserProfile;
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_PROFILE, 'readwrite');
      const store = transaction.objectStore(STORE_PROFILE);
      const request = store.put({ id: 'main_profile', data: profile });

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.error('Failed to save profile to IndexedDB', err);
  }
}
