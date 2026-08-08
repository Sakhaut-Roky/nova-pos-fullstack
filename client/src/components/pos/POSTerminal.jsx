import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, RefreshCw, AlertCircle, Loader2 } from 'lucide-react';
import { ProductGrid } from './ProductGrid';
import { CartSidebar } from './CartSidebar';
import { CheckoutActions } from './CheckoutActions';
import { useCartStore } from '../../store/useCartStore';
import api from '../../api/axios';
import { searchOfflineCatalog, db } from '../../db/offlineDatabase';

const fallbackDemoProducts = [
  { id: '1', sku: 'FOOD-001', name: 'Classic Bacon Cheeseburger', category: 'Food', retail_price: 12.99, stock_quantity: 45, image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80' },
  { id: '2', sku: 'BEV-001', name: 'Artisan Double Espresso', category: 'Beverage', retail_price: 4.50, stock_quantity: 120, image_url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=400&q=80' },
  { id: '3', sku: 'SIDE-001', name: 'Crispy Golden French Fries', category: 'Sides', retail_price: 5.49, stock_quantity: 80, image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80' },
  { id: '4', sku: 'FOOD-002', name: 'Fresh Caesar Chicken Salad', category: 'Food', retail_price: 10.99, stock_quantity: 30, image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80' },
  { id: '5', sku: 'BEV-002', name: 'Organic Iced Caramel Latte', category: 'Beverage', retail_price: 5.99, stock_quantity: 65, image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80' },
  { id: '6', sku: 'DES-001', name: 'New York Baked Cheesecake', category: 'Dessert', retail_price: 6.99, stock_quantity: 25, image_url: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=400&q=80' },
  { id: '7', sku: 'BEV-003', name: 'Sparkling Mineral Water', category: 'Beverage', retail_price: 3.25, stock_quantity: 150, image_url: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=400&q=80' },
  { id: '8', sku: 'SIDE-002', name: 'Truffle Garlic Breadsticks', category: 'Sides', retail_price: 6.49, stock_quantity: 50, image_url: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=400&q=80' }
];

export function POSTerminal() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const addItem = useCartStore(state => state.addItem);

  // Fetch product list from Django backend (GET /api/products/) using useEffect
  const fetchProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get('/products/');
      const data = Array.isArray(response.data) 
        ? response.data 
        : (response.data?.results || []);
      
      if (data.length > 0) {
        setProducts(data);
        await db.products.clear();
        await db.products.bulkPut(data);
      } else {
        setProducts(fallbackDemoProducts);
        await db.products.bulkPut(fallbackDemoProducts);
      }
    } catch (err) {
      console.warn('[POSTerminal] Backend connection failed, attempting offline database lookup...', err);
      try {
        const offlineData = await searchOfflineCatalog(searchQuery, selectedCategory);
        if (offlineData && offlineData.length > 0) {
          setProducts(offlineData);
        } else {
          setProducts(fallbackDemoProducts);
          await db.products.bulkPut(fallbackDemoProducts);
        }
      } catch (offlineErr) {
        setProducts(fallbackDemoProducts);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products by search query and category
  const filteredProducts = products.filter(product => {
    const nameStr = product.name || product.product_name || '';
    const skuStr = product.sku || '';
    const barcodeStr = product.barcode || '';
    const categoryStr = product.category_name || product.category || '';

    const matchesSearch = searchQuery === '' ||
      nameStr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skuStr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      barcodeStr.includes(searchQuery);

    const matchesCategory = selectedCategory === 'All' ||
      categoryStr.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Food', 'Beverage', 'Sides', 'Dessert'];

  return (
    <div className="h-full flex flex-col lg:flex-row gap-4 min-w-0">
      {/* 1. Left Catalog Pane */}
      <div className="flex-1 flex flex-col min-w-0 h-full gap-4">
        {/* Hardware Status Toolbar */}
        <CheckoutActions />

        {/* Search Bar & Category Pills */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-3 flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products by SKU, barcode, title... (e.g. Burger)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            <button 
              onClick={fetchProducts}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-colors"
              title="Refresh Catalog from Server"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <SlidersHorizontal className="w-4 h-4 text-slate-500 flex-shrink-0 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Catalog Grid Container */}
        <div className="flex-1 min-h-0">
          {isLoading ? (
            <div className="h-full flex flex-col items-center justify-center p-8 border border-slate-800 rounded-2xl bg-slate-900/40 min-h-[300px]">
              <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-3" />
              <p className="text-sm font-semibold text-slate-300">Fetching products from Django backend...</p>
              <p className="text-xs text-slate-500 mt-1">GET /api/products/</p>
            </div>
          ) : error && products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 border border-red-900/40 rounded-2xl bg-red-950/20 text-center min-h-[300px]">
              <AlertCircle className="w-12 h-12 text-red-400 mb-3" />
              <h3 className="text-base font-bold text-red-200">Failed to Load Products</h3>
              <p className="text-xs text-red-400 mt-1 mb-4 max-w-md">{error}</p>
              <button
                onClick={fetchProducts}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl text-xs flex items-center gap-2 transition-colors shadow-lg shadow-red-600/30"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Retry Fetch
              </button>
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between text-xs text-amber-400">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                  <button onClick={fetchProducts} className="underline text-amber-300 hover:text-amber-200">
                    Retry Server
                  </button>
                </div>
              )}
              <ProductGrid 
                products={filteredProducts}
                onSelectProduct={(item) => addItem(item)}
              />
            </>
          )}
        </div>
      </div>

      {/* 2. Right Cart & Billing Pane */}
      <div className="w-full lg:w-[420px] xl:w-[460px] h-full flex-shrink-0">
        <CartSidebar />
      </div>
    </div>
  );
}
