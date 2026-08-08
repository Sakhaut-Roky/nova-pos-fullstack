import { useEffect, useRef } from 'react';

/**
 * Custom React Hook for Global Hardware Barcode Scanner (Keyboard Wedge Mode).
 * Captures rapid character streams (<35ms interval) and triggers callback on 'Enter'.
 *
 * @param {Function} onScan - Callback function receiving scanned barcode string
 * @param {Object} options - Configuration options (timeout, minLength)
 */
export function useBarcodeScanner(onScan, options = {}) {
  const { timeout = 35, minLength = 4 } = options;

  const bufferRef = useRef('');
  const lastKeyTimeRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (event) => {
      // Ignore key events if focused on input, textarea or select elements
      const targetTag = event.target.tagName.toLowerCase();
      if (['input', 'textarea', 'select'].includes(targetTag)) {
        return;
      }

      const currentTime = Date.now();
      const timeDiff = currentTime - lastKeyTimeRef.current;
      lastKeyTimeRef.current = currentTime;

      // Reset buffer if time between keystrokes exceeds scanner threshold
      if (timeDiff > timeout) {
        bufferRef.current = '';
      }

      if (event.key === 'Enter') {
        if (bufferRef.current.length >= minLength) {
          event.preventDefault();
          const barcode = bufferRef.current.trim();
          console.log(`[BarcodeScanner] Captured Barcode: ${barcode}`);
          onScan(barcode);
        }
        bufferRef.current = '';
      } else if (event.key.length === 1) {
        // Append printable character
        bufferRef.current += event.key;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onScan, timeout, minLength]);
}
