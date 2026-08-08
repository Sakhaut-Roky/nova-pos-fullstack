/**
 * WebUSB ESC/POS Thermal Printer & Cash Drawer Utility Driver.
 * Direct binary communication with thermal receipt printers (Epson, Xprinter, Star, Bixolon).
 */

// Basic ESC/POS Control Codes
const ESC = 0x1b;
const GS = 0x1d;

/**
 * Request WebUSB connection to a physical thermal printer device.
 */
export const connectPrinter = async () => {
  if (!navigator.usb) {
    throw new Error('WebUSB API is not supported in this browser. Please use Chrome/Edge.');
  }

  try {
    const device = await navigator.usb.requestDevice({
      filters: [{ classCode: 7 }] // USB Printer Class
    });

    await device.open();
    await device.selectConfiguration(1);
    await device.claimInterface(0);

    console.log('[WebUSB Printer] Successfully connected:', device.productName);
    return device;
  } catch (error) {
    console.error('[WebUSB Printer] Connection failed:', error);
    throw error;
  }
};

/**
 * Generates raw ESC/POS byte array for printing receipt & triggering RJ11 Cash Drawer.
 */
export const generateReceiptBuffer = (saleData, storeInfo = {}) => {
  const bytes = [];

  const addBytes = (arr) => bytes.push(...arr);
  const addText = (str) => {
    const encoder = new TextEncoder();
    addBytes(Array.from(encoder.encode(str)));
  };

  // 1. Initialize Printer (ESC @)
  addBytes([ESC, 0x40]);

  // 2. Alignment: Center (ESC a 1)
  addBytes([ESC, 0x61, 0x01]);

  // Store Header
  addBytes([ESC, 0x45, 0x01]); // Bold ON
  addText(`${storeInfo.name || 'ENTERPRISE RETAIL STORE'}\n`);
  addBytes([ESC, 0x45, 0x00]); // Bold OFF
  addText(`${storeInfo.address || '123 Commercial Avenue, Suite 100'}\n`);
  addText(`Tel: ${storeInfo.phone || '+1 (800) 555-0199'}\n`);
  addText(`------------------------------------------------\n`);

  // Invoice Meta Info
  addBytes([ESC, 0x61, 0x00]); // Alignment: Left
  addText(`Invoice #: ${saleData.invoice_number || 'INV-LOCAL'}\n`);
  addText(`Date: ${new Date().toLocaleString()}\n`);
  addText(`Customer: ${saleData.customer_name || 'Walk-in Customer'}\n`);
  addText(`------------------------------------------------\n`);

  // Table Columns Header
  addText(`ITEM                        QTY    PRICE    TOTAL\n`);
  addText(`------------------------------------------------\n`);

  // Sale Line Items
  if (saleData.items && saleData.items.length > 0) {
    saleData.items.forEach(item => {
      const name = (item.name || item.variant_name || 'Item').padEnd(25, ' ').slice(0, 25);
      const qty = String(item.quantity).padStart(5, ' ');
      const price = `$${Number(item.unit_price).toFixed(2)}`.padStart(8, ' ');
      const total = `$${(item.unit_price * item.quantity).toFixed(2)}`.padStart(8, ' ');
      addText(`${name} ${qty} ${price} ${total}\n`);
    });
  }

  addText(`------------------------------------------------\n`);

  // Financial Totals
  addBytes([ESC, 0x61, 0x02]); // Alignment: Right
  addText(`Subtotal: $${Number(saleData.subtotal || 0).toFixed(2)}\n`);
  addText(`Discount: -$${Number(saleData.discount || 0).toFixed(2)}\n`);
  addText(`Tax (5%): $${Number(saleData.tax || 0).toFixed(2)}\n`);

  addBytes([ESC, 0x45, 0x01]); // Double Height / Bold for Grand Total
  addBytes([GS, 0x21, 0x11]);
  addText(`GRAND TOTAL: $${Number(saleData.grand_total || 0).toFixed(2)}\n`);
  addBytes([GS, 0x21, 0x00]); // Normal text size
  addBytes([ESC, 0x45, 0x00]);

  addText(`------------------------------------------------\n`);

  // Footer Message
  addBytes([ESC, 0x61, 0x01]); // Alignment: Center
  addText(`Thank you for shopping with us!\n`);
  addText(`Powered by NovaPulse Multi-Tenant POS SaaS\n\n\n`);

  // 3. RJ11 Cash Drawer Kick Pulse (ESC p m t1 t2)
  // Pin 2 pulse to open cash drawer
  addBytes([ESC, 0x70, 0x00, 0x19, 0xfa]);

  // 4. Paper Cut Command (GS V 66 0)
  addBytes([GS, 0x56, 0x42, 0x00]);

  return new Uint8Array(bytes);
};

/**
 * Transmits ESC/POS byte buffer to connected WebUSB printer.
 */
export const printReceipt = async (device, buffer) => {
  if (!device) {
    console.warn('[WebUSB Printer] No device connected. Simulating thermal print command...');
    return false;
  }

  try {
    // Standard endpoint 1 for out transfer in USB printer class
    await device.transferOut(1, buffer);
    console.log('[WebUSB Printer] Receipt & Cash Drawer command sent successfully.');
    return true;
  } catch (error) {
    console.error('[WebUSB Printer] Error transmitting bytes to printer:', error);
    throw error;
  }
};
