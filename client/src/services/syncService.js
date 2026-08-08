import { db } from '../db/offlineDatabase';

/**
 * Sync Service for Enterprise POS.
 * Handles online API calls & fallback offline queue persistence into Dexie.js IndexedDB.
 */

// Generate UUID v4 for transaction idempotency
export const generateIdempotencyKey = () => {
  return 'idx-' + 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

/**
 * Submits checkout transaction online or queues locally if offline/network error.
 */
export const checkoutCart = async (checkoutPayload, authToken = null) => {
  const isOnline = navigator.onLine;

  if (isOnline) {
    try {
      const response = await fetch('/api/pos/checkout/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken && { 'Authorization': `Bearer ${authToken}` })
        },
        body: JSON.stringify(checkoutPayload)
      });

      if (response.ok) {
        const data = await response.json();
        return { success: true, isOffline: false, sale: data };
      }

      // If server returned 5xx error, queue locally for retry
      if (response.status >= 500) {
        throw new Error(`Server status ${response.status}`);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Checkout failed');
      }

    } catch (error) {
      console.warn('[SyncService] Online request failed, saving to IndexedDB queue...', error);
      await queueOfflineTransaction(checkoutPayload);
      return { success: true, isOffline: true, message: 'Saved to offline sync queue.' };
    }
  } else {
    // Explicitly Offline
    await queueOfflineTransaction(checkoutPayload);
    return { success: true, isOffline: true, message: 'Transaction queued locally offline.' };
  }
};

/**
 * Queue transaction payload into Dexie syncQueue
 */

const queueOfflineTransaction = async (payload) => {
  await db.syncQueue.add({
    idempotencyKey: payload.idempotency_key,
    payload: { ...payload, is_offline_sync: true },
    createdAt: new Date().toISOString(),
    retryCount: 0
  });
  console.log(`[SyncService] Transaction ${payload.idempotency_key} queued in IndexedDB.`);
};

/**
 * Background Queue Reconciliation Worker
 * Iterates through Dexie syncQueue and pushes to Django REST API upon network restoration.
 */
export const processSyncQueue = async (authToken = null) => {
  if (!navigator.onLine) return;

  const pendingItems = await db.syncQueue.toArray();
  if (pendingItems.length === 0) return;

  console.log(`[SyncEngine] Processing ${pendingItems.length} pending offline transactions...`);

  for (const item of pendingItems) {
    try {
      const res = await fetch('/api/pos/checkout/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken && { 'Authorization': `Bearer ${authToken}` })
        },
        body: JSON.stringify(item.payload)
      });

      if (res.ok || res.status === 409) { // 201 Created or 409 Conflict (already processed)
        await db.syncQueue.delete(item.id);
        console.log(`[SyncEngine] Successfully synced transaction #${item.idempotencyKey}`);
      } else {
        // Increment retry count
        await db.syncQueue.update(item.id, { retryCount: item.retryCount + 1 });
      }
    } catch (err) {
      console.error(`[SyncEngine] Failed syncing item #${item.id}`, err);
    }
  }
};

// Listen for network reconnect event to auto-sync
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    console.log('[Network] Internet connection restored. Triggering auto-sync...');
    processSyncQueue();
  });
}
