import Dexie from 'dexie';

/**
 * Dexie.js IndexedDB Schema for Offline-First Enterprise POS Terminal.
 * Stores local product catalog for instant offline search and queues
 * completed sales transactions during network outages.
 */
export const db = new Dexie('EnterprisePOSOfflineDB');

db.version(1).stores({
  // Indexed catalog for fast offline lookup
  products: 'id, sku, barcode, name, category, retail_price, is_active',
  
  // Pending offline transactions queue for reconciliation
  syncQueue: '++id, idempotencyKey, createdAt, retryCount'
});

/**
 * Helper to bulk seed/update local catalog from backend
 */
export const updateLocalCatalog = async (productsArray) => {
  try {
    await db.products.bulkPut(productsArray);
    console.log(`[IndexedDB] Local catalog updated with ${productsArray.length} items.`);
  } catch (err) {
    console.error('[IndexedDB] Failed to update local catalog', err);
  }
};

/**
 * Fast offline search implementation
 */
export const searchOfflineCatalog = async (query = '', category = 'All') => {
  let collection = db.products.toCollection();
  
  if (category && category !== 'All') {
    collection = db.products.where('category').equals(category);
  }

  const items = await collection.toArray();
  
  if (!query.trim()) return items;

  const q = query.toLowerCase();
  return items.filter(p => 
    p.name.toLowerCase().includes(q) || 
    p.sku.toLowerCase().includes(q) || 
    (p.barcode && p.barcode.toLowerCase().includes(q))
  );
};
