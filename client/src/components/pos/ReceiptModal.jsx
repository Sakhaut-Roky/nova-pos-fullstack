import React from 'react';
import { X, Printer, CheckCircle, Download } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext';

export function ReceiptModal({ isOpen, onClose, receiptData }) {
  const { formatPrice, branch } = useLocale();

  if (!isOpen || !receiptData) return null;

  const handlePrint = () => {
    window.print();
  };

  const {
    order_id = `INV-${Date.now().toString().slice(-6)}`,
    items = [],
    subtotal = 0,
    tax = 0,
    grand_total = 0,
    customer_name = 'Walk-in Customer',
    payment_method = 'CASH',
    created_at = new Date().toLocaleString()
  } = receiptData;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-slate-100 text-sm">Payment Successful</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Printable Receipt Paper Container */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950/50">
          <div 
            id="printable-receipt" 
            className="bg-white text-slate-900 p-6 rounded-xl shadow-lg border border-slate-200 font-mono text-xs space-y-4"
          >
            {/* Store Branding */}
            <div className="text-center border-b border-slate-300 pb-3 space-y-1">
              <h2 className="text-base font-black tracking-tight text-slate-950">NOVAPOS ENTERPRISE SAAS</h2>
              <p className="text-[10px] text-slate-600 font-semibold">{branch}</p>
              <p className="text-[10px] text-slate-500">TEL: +880 1700-000000 / +1 (800) 555-0199</p>
            </div>

            {/* Receipt Details */}
            <div className="space-y-1 text-[11px] text-slate-700 border-b border-slate-300 pb-3">
              <div className="flex justify-between">
                <span>INVOICE #:</span>
                <span className="font-bold text-slate-900">{order_id}</span>
              </div>
              <div className="flex justify-between">
                <span>DATE:</span>
                <span>{created_at}</span>
              </div>
              <div className="flex justify-between">
                <span>CUSTOMER:</span>
                <span className="font-semibold">{customer_name}</span>
              </div>
              <div className="flex justify-between">
                <span>PAYMENT:</span>
                <span className="font-bold text-blue-800">{payment_method}</span>
              </div>
            </div>

            {/* Itemized Table */}
            <div className="space-y-2 border-b border-slate-300 pb-3">
              <div className="grid grid-cols-12 font-bold text-slate-800 border-b border-slate-200 pb-1">
                <span className="col-span-6">ITEM</span>
                <span className="col-span-2 text-center">QTY</span>
                <span className="col-span-4 text-right">TOTAL</span>
              </div>

              {items.map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 text-slate-700 text-[11px]">
                  <span className="col-span-6 truncate font-medium">{item.name}</span>
                  <span className="col-span-2 text-center">{item.quantity}</span>
                  <span className="col-span-4 text-right font-bold">{formatPrice((item.unit_price || item.price || 0) * item.quantity)}</span>
                </div>
              ))}
            </div>

            {/* Financial Summary */}
            <div className="space-y-1 text-[11px] pt-1">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax (5%):</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-950 border-t border-slate-400 pt-2 mt-1">
                <span>GRAND TOTAL:</span>
                <span>{formatPrice(grand_total)}</span>
              </div>
            </div>

            {/* Footer Barcode Simulation & MFS Verification */}
            <div className="text-center pt-4 border-t border-dashed border-slate-300">
              <div className="tracking-[0.3em] font-mono text-[10px] text-slate-400">||| | |||| | ||||| |||</div>
              <p className="text-[9px] text-slate-500 mt-1">bKash / Nagad Verified • Thank you for your business!</p>
            </div>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-colors"
          >
            <Printer className="w-4 h-4" /> Print Thermal Receipt (80mm)
          </button>
          <button
            onClick={onClose}
            className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

