import React, { useState } from 'react';
import { Users, Search, UserPlus, Star, ShoppingBag, CreditCard, Mail, Phone } from 'lucide-react';

const initialCustomers = [
  { id: '1', name: 'Sophia Martinez', email: 'sophia.m@example.com', phone: '+1 (555) 234-5678', points: 1450, totalSpent: '$420.50', status: 'VIP Member', visits: 18 },
  { id: '2', name: 'James Wilson', email: 'jwilson@example.com', phone: '+1 (555) 876-5432', points: 820, totalSpent: '$245.00', status: 'Regular', visits: 12 },
  { id: '3', name: 'Olivia Taylor', email: 'olivia.t@example.com', phone: '+1 (555) 345-6789', points: 2100, totalSpent: '$780.90', status: 'VIP Member', visits: 31 },
  { id: '4', name: 'Liam Anderson', email: 'liam.a@example.com', phone: '+1 (555) 987-6543', points: 150, totalSpent: '$45.20', status: 'New Customer', visits: 2 },
  { id: '5', name: 'Emma White', email: 'ewhite@example.com', phone: '+1 (555) 456-7890', points: 540, totalSpent: '$160.00', status: 'Regular', visits: 7 },
];

export function CustomersView() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '', phone: '' });

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCustomer.name || !newCustomer.email) return;
    const created = {
      id: Date.now().toString(),
      name: newCustomer.name,
      email: newCustomer.email,
      phone: newCustomer.phone || '+1 (555) 000-0000',
      points: 100,
      totalSpent: '$0.00',
      status: 'New Customer',
      visits: 1
    };
    setCustomers([created, ...customers]);
    setNewCustomer({ name: '', email: '', phone: '' });
    setIsModalOpen(false);
  };

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-1">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">TOTAL CUSTOMERS</div>
            <div className="text-2xl font-bold text-white">{customers.length} Members</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">VIP MEMBERS</div>
            <div className="text-2xl font-bold text-amber-400">
              {customers.filter(c => c.status === 'VIP Member').length} VIPs
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400">AVG SPEND / MEMBER</div>
            <div className="text-2xl font-bold text-emerald-400">$330.30</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by customer name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full md:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/30"
        >
          <UserPlus className="w-4 h-4" /> Add New Customer
        </button>
      </div>

      {/* Customer List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => (
          <div key={c.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-white shadow-md">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{c.name}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      c.status === 'VIP Member'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {c.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-400 my-4 border-t border-slate-800/80 pt-3">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span className="truncate">{c.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span>{c.phone}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800/60 text-center">
              <div>
                <div className="text-[10px] text-slate-500 font-semibold">VISITS</div>
                <div className="text-sm font-bold text-white">{c.visits}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-semibold">POINTS</div>
                <div className="text-sm font-bold text-amber-400">{c.points}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-semibold">SPENT</div>
                <div className="text-sm font-bold text-emerald-400">{c.totalSpent}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Register New Customer</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Connor"
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="sarah@example.com"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="+1 (555) 123-4567"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs shadow-lg shadow-blue-600/30"
                >
                  Register Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
