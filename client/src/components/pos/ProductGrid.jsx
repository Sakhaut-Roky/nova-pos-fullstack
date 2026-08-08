import React from 'react';
import { Plus, Tag, AlertTriangle } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext';

export function ProductGrid({ products = [], onSelectProduct }) {
  const { formatPrice } = useLocale();

  if (products.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500 p-8 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <Tag className="w-12 h-12 mb-3 text-slate-600 animate-bounce" />
        <h3 className="text-base font-semibold text-slate-300">No products found</h3>
        <p className="text-xs text-slate-500 mt-1">Try clearing your search query or selecting another category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3.5 overflow-y-auto no-scrollbar max-h-full pr-1 pb-4">
      {products.map((product) => {
        const stockNum = product.stock !== undefined ? product.stock : 45;
        const isLowStock = stockNum <= 5;
        const priceVal = product.retail_price || 0;

        return (
          <div
            key={product.id}
            onClick={() => onSelectProduct(product)}
            className="group relative bg-slate-900/90 border border-slate-800 hover:border-blue-500/80 rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 active:scale-[0.98]"
          >
            {/* Top Card Tags */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-md bg-slate-800 text-blue-400 border border-slate-700/80 uppercase">
                  {product.category || 'General'}
                </span>
                <span className="text-[11px] font-mono text-slate-500 font-semibold truncate">
                  {product.sku}
                </span>
              </div>

              {/* Product Title */}
              <h4 className="font-semibold text-sm text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-2 mb-2 leading-snug">
                {product.name}
              </h4>
            </div>

            {/* Bottom Details & Add Button */}
            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <div>
                <div className="text-base font-extrabold text-emerald-400 tracking-tight">
                  {formatPrice(priceVal)}
                </div>
                
                {/* Stock Level Indicator */}
                <div className="flex items-center gap-1 mt-0.5">
                  {isLowStock ? (
                    <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-amber-400" /> Low ({stockNum})
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-slate-400">
                      Stock: <strong className="text-slate-300">{stockNum}</strong>
                    </span>
                  )}
                </div>
              </div>

              {/* Quick Add Button */}
              <div className="w-8 h-8 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-200 group-hover:scale-110 flex-shrink-0">
                <Plus className="w-4 h-4 stroke-[3]" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

