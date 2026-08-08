import React, { useState } from 'react';
import { Package, Search, Plus, ArrowUpDown, AlertTriangle, CheckCircle, RefreshCw, BarChart2, ShoppingCart } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

const initialInventory = [
  { id: '1', sku: 'RICE-001', name: 'Miniket Premium Rice 25kg (মিনিকেট চাল)', category: 'Grocery (মুদি)', priceUsd: 15.42, stock: 14, minStock: 25, status: 'Low Stock' },
  { id: '2', sku: 'OIL-002', name: 'Teer Fortified Soyabean Oil 5L (সয়াবিন তেল)', category: 'Grocery (মুদি)', priceUsd: 7.42, stock: 8, minStock: 15, status: 'Low Stock' },
  { id: '3', sku: 'FLOUR-003', name: 'Fresh Whole Wheat Atta 2kg (ফ্রেশ আটা)', category: 'Grocery (মুদি)', priceUsd: 1.00, stock: 95, minStock: 30, status: 'In Stock' },
  { id: '4', sku: 'SPICE-004', name: 'Radhuni Pure Spices Combo Pack', category: 'Spices', priceUsd: 2.33, stock: 42, minStock: 15, status: 'In Stock' },
  { id: '5', sku: 'FOOD-001', name: 'Classic Bacon Cheeseburger', category: 'Food', priceUsd: 12.99, stock: 45, minStock: 15, status: 'In Stock' },
  { id: '6', sku: 'BEV-001', name: 'Artisan Double Espresso', category: 'Beverage', priceUsd: 4.50, stock: 120, minStock: 30, status: 'In Stock' },
  { id: '7', sku: 'SIDE-001', name: 'Crispy Golden French Fries', category: 'Sides', priceUsd: 5.49, stock: 8, minStock: 20, status: 'Low Stock' },
  { id: '8', sku: 'DES-001', name: 'New York Baked Cheesecake', category: 'Dessert', priceUsd: 6.99, stock: 0, minStock: 10, status: 'Out of Stock' }
];

export function InventoryView() {
  const { formatPrice, lang } = useLocale();
  const [items, setItems] = useState(initialInventory);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [poCreated, setPoCreated] = useState(false);
  const [newItem, setNewItem] = useState({ sku: '', name: '', category: 'Grocery (মুদি)', priceUsd: '', stock: '' });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const lowStockCount = items.filter(i => i.stock <= i.minStock && i.stock > 0).length;
  const outOfStockCount = items.filter(i => i.stock === 0).length;
  const totalStock = items.reduce((acc, i) => acc + i.stock, 0);

  const handleCreatePo = () => {
    setPoCreated(true);
    setTimeout(() => setPoCreated(false), 3500);
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.sku || !newItem.priceUsd) return;
    const stockNum = parseInt(newItem.stock) || 0;
    const created = {
      id: Date.now().toString(),
      sku: newItem.sku.toUpperCase(),
      name: newItem.name,
      category: newItem.category,
      priceUsd: parseFloat(newItem.priceUsd) || 0,
      stock: stockNum,
      minStock: 15,
      status: stockNum === 0 ? 'Out of Stock' : stockNum <= 15 ? 'Low Stock' : 'In Stock'
    };
    setItems([created, ...items]);
    setNewItem({ sku: '', name: '', category: 'Grocery (মুদি)', priceUsd: '', stock: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-1 text-slate-100">
      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">TOTAL CATALOG</div>
            <div className="text-2xl font-bold text-white">{items.length} Products</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">TOTAL UNITS</div>
            <div className="text-2xl font-bold text-white">{totalStock} Units</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-amber-400">LOW STOCK ALERTS</div>
            <div className="text-2xl font-bold text-amber-300">{lowStockCount} Items</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-red-400">OUT OF STOCK</div>
            <div className="text-2xl font-bold text-red-400">{outOfStockCount} Items</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-3 w-full md:w-auto flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={lang === 'bn' ? "SKU বা পণ্যের নাম দিয়ে খুঁজুন (যেমন: মিনিকেট চাল)..." : "Search by SKU or item name..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-sm rounded-xl px-3 py-2.5 focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Grocery (মুদি)">Grocery (মুদি)</option>
            <option value="Spices">Spices</option>
            <option value="Food">Food</option>
            <option value="Beverage">Beverage</option>
            <option value="Sides">Sides</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleCreatePo}
            className="w-full md:w-auto px-4 py-2.5 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingCart className="w-4 h-4 text-amber-400" />
            <span>{poCreated ? "PO Order #8042 Sent!" : (lang === 'bn' ? "অটো সপ্লায়ার PO তৈরি করুন" : "Auto Restock PO")}</span>
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full md:w-auto px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/30"
          >
            <Plus className="w-4 h-4" /> {lang === 'bn' ? "নতুন পণ্য যোগ করুন" : "Add Inventory Item"}
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-6">SKU</th>
                <th className="py-3.5 px-6">Item Name</th>
                <th className="py-3.5 px-6">Category</th>
                <th className="py-3.5 px-6">Retail Price</th>
                <th className="py-3.5 px-6">Stock Level</th>
                <th className="py-3.5 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredItems.map(item => (
                <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-6 font-mono text-xs text-blue-400 font-bold">{item.sku}</td>
                  <td className="py-4 px-6 font-semibold text-white">{item.name}</td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-bold text-emerald-400">{formatPrice(item.priceUsd)}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold w-10">{item.stock}</span>
                      <div className="w-24 bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                        <div
                          className={`h-full rounded-full ${
                            item.stock === 0 ? 'bg-red-500' : item.stock <= item.minStock ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(100, (item.stock / 150) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit ${
                      item.status === 'In Stock'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : item.status === 'Low Stock'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        : 'bg-red-500/10 text-red-400 border border-red-500/30'
                    }`}>
                      {item.status === 'In Stock' ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Item Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add New Inventory Item</h3>
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">SKU Code</label>
                <input
                  type="text"
                  placeholder="e.g. RICE-002"
                  value={newItem.sku}
                  onChange={(e) => setNewItem({ ...newItem, sku: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Product Title</label>
                <input
                  type="text"
                  placeholder="e.g. Nazirshail Rice 25kg"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                  <select
                    value={newItem.category}
                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none"
                  >
                    <option value="Grocery (মুদি)">Grocery (মুদি)</option>
                    <option value="Spices">Spices</option>
                    <option value="Food">Food</option>
                    <option value="Beverage">Beverage</option>
                    <option value="Sides">Sides</option>
                    <option value="Dessert">Dessert</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Price (USD $)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="15.00"
                    value={newItem.priceUsd}
                    onChange={(e) => setNewItem({ ...newItem, priceUsd: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Stock Quantity</label>
                <input
                  type="number"
                  placeholder="50"
                  value={newItem.stock}
                  onChange={(e) => setNewItem({ ...newItem, stock: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs transition-colors shadow-lg shadow-blue-600/30"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
