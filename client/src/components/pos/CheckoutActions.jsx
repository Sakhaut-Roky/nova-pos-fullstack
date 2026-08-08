import React, { useState } from 'react';
import { useCartStore } from '../../store/useCartStore';
import { useBarcodeScanner } from '../../hooks/useBarcodeScanner';
import { connectPrinter, generateReceiptBuffer, printReceipt } from '../../services/printerService';
import { searchOfflineCatalog } from '../../db/offlineDatabase';

export function CheckoutActions({ onCheckoutTrigger }) {
  const [printerDevice, setPrinterDevice] = useState(null);
  const [printerStatus, setPrinterStatus] = useState('Disconnected');
  const [scanMessage, setScanMessage] = useState(null);

  const { addItem, cart, getGrandTotal, getSubtotal, getTaxTotal, discountAmount, customerName } = useCartStore();

  // 1. Hardware Barcode Scanner Listener
  useBarcodeScanner(async (scannedBarcode) => {
    console.log(`[CheckoutActions] Barcode scanned: ${scannedBarcode}`);
    setScanMessage(`Scanned: ${scannedBarcode}`);

    // Search catalog for scanned barcode
    const matches = await searchOfflineCatalog(scannedBarcode);
    if (matches.length > 0) {
      addItem(matches[0]);
      setScanMessage(`Added "${matches[0].name}" to cart!`);
    } else {
      setScanMessage(`Barcode "${scannedBarcode}" not found in catalog.`);
    }

    setTimeout(() => setScanMessage(null), 3000);
  });

  // 2. Connect WebUSB Printer & Cash Drawer
  const handleConnectPrinter = async () => {
    try {
      setPrinterStatus('Connecting...');
      const device = await connectPrinter();
      setPrinterDevice(device);
      setPrinterStatus(`Connected: ${device.productName || 'ESC/POS Thermal Printer'}`);
    } catch (err) {
      console.error(err);
      setPrinterStatus('Failed to connect USB Printer');
    }
  };

  // 3. Trigger Print & Open Cash Drawer
  const handlePrintReceiptAndKickDrawer = async () => {
    const saleData = {
      invoice_number: `INV-${Date.now().toString().slice(-6)}`,
      customer_name: customerName,
      items: cart,
      subtotal: getSubtotal(),
      tax: getTaxTotal(),
      discount: discountAmount,
      grand_total: getGrandTotal()
    };

    const buffer = generateReceiptBuffer(saleData, {
      name: 'NOVAPULSE POS STORE',
      address: '77 Commerce Way, Retail City',
      phone: '+1 (888) 555-0199'
    });

    if (printerDevice) {
      await printReceipt(printerDevice, buffer);
    } else {
      alert('⚡ Demo Mode: ESC/POS Thermal Receipt command & Cash Drawer pulse generated!');
    }
  };

  return (
    <div className="checkout-hardware-toolbar glass-card p-3 my-3">
      <div className="flex-between">
        <div className="hardware-status-group">
          <span className="text-sm font-semibold">Hardware Integration:</span>
          
          {/* USB Printer Button */}
          <button 
            className={`btn btn-sm ${printerDevice ? 'btn-emerald' : 'btn-secondary'}`}
            onClick={handleConnectPrinter}
          >
            🖨️ {printerDevice ? 'Printer Ready' : 'Connect Thermal Printer (WebUSB)'}
          </button>

          <span className="status-text text-xs">{printerStatus}</span>
        </div>

        <div className="scanner-badge text-xs">
          <span className="pulse-icon">🟢</span> Barcode Scanner Active (KeyWedge Ready)
        </div>
      </div>

      {scanMessage && (
        <div className="scan-toast-alert mt-2 p-2 text-xs text-center bg-indigo-900 border border-indigo-500 rounded">
          {scanMessage}
        </div>
      )}

      {cart.length > 0 && (
        <div className="print-action-bar mt-3 pt-2 border-t flex-between">
          <button 
            className="btn btn-secondary btn-sm"
            onClick={handlePrintReceiptAndKickDrawer}
          >
            💵 Kick Cash Drawer & Print Receipt
          </button>
        </div>
      )}
    </div>
  );
}
