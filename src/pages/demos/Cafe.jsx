import React, { useState } from 'react';
import { Coffee, Search, LogOut, LayoutDashboard, Package, Users, FileText, Settings, Bell, AlertTriangle, CheckCircle2, MoreVertical, ChevronDown, ArrowLeft, Filter, Plus, Truck, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const initialInventory = [
  { id: 1, name: 'House Blend (Dark Roast)', sku: 'SKU-HBD45', category: 'Coffee Beans', qty: 345, unit: 'kg', reorder: 120 },
  { id: 2, name: 'Ethiopian Yirgacheffe', sku: 'SKU-EY09', category: 'Coffee Beans', qty: 18, unit: 'kg', reorder: 35 },
  { id: 3, name: 'Whole Milk (3.2%)', sku: 'SKU-WM32', category: 'Dairy', qty: 210, unit: 'L', reorder: 80 },
  { id: 4, name: 'Oat Milk (Barista)', sku: 'SKU-OM08', category: 'Dairy', qty: 58, unit: 'L', reorder: 60 },
  { id: 5, name: 'Almond Milk', sku: 'SKU-AM15', category: 'Dairy', qty: 92, unit: 'L', reorder: 40 },
  { id: 6, name: 'Vanilla Syrup', sku: 'SKU-VS22', category: 'Syrups', qty: 14, unit: 'Btls', reorder: 5 },
  { id: 7, name: 'Pastry Flour (AP)', sku: 'SKU-PF01', category: 'Bakery', qty: 50, unit: 'kg', reorder: 60 },
  { id: 8, name: 'Paper Cups (12oz)', sku: 'SKU-PC12', category: 'Supplies', qty: 4500, unit: 'Units', reorder: 1500 },
];

export default function Cafe() {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState('');
  const [activeMenu, setActiveMenu] = useState('Settings');
  const [alertThreshold, setAlertThreshold] = useState(25);

  const restock = (id) => {
    setInventory(inventory.map(item => {
      if (item.id === id) {
        return { ...item, qty: item.qty + item.reorder };
      }
      return item;
    }));
  };

  // Dinamis menghitung status berdasarkan alertThreshold
  const inventoryWithStatus = inventory.map(item => {
    let status = 'SAFE';
    // Warning jika stok <= reorder point
    if (item.qty <= item.reorder) status = 'WARNING';
    // Critical jika stok <= reorder point * (alertThreshold / 100)
    if (item.qty <= item.reorder * (alertThreshold / 100)) status = 'CRITICAL';
    return { ...item, status };
  });

  const filtered = inventoryWithStatus.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase()));

  const criticalCount = inventoryWithStatus.filter(i => i.status === 'CRITICAL').length;
  const warningCount = inventoryWithStatus.filter(i => i.status === 'WARNING').length;
  const safeCount = inventoryWithStatus.length - criticalCount - warningCount;
  const safePercent = Math.round((safeCount / inventoryWithStatus.length) * 100) || 0;

  return (
    <div className="min-h-screen bg-[#121212] font-sans flex items-center justify-center p-4">
      {/* Outer Browser Window Mockup */}
      <div className="w-full max-w-[1400px] h-[90vh] bg-[#1a1b23] rounded-xl flex shadow-2xl overflow-hidden border border-gray-800">
        
        {/* Sidebar */}
        <aside className="w-64 bg-[#14151c] flex flex-col border-r border-gray-800/60">
          <div className="p-6 pb-2">
            <Link to="/" className="text-gray-500 hover:text-[#d4a373] text-sm flex items-center gap-2 mb-8 transition-colors"><ArrowLeft size={16}/> Back to Portofolio</Link>
            <div className="flex items-center gap-3 text-[#d4a373] mb-8">
              <Coffee size={32} />
              <div>
                <h1 className="font-bold text-lg leading-none tracking-wider">THE DAILY</h1>
                <h1 className="font-bold text-lg leading-none tracking-wider">GRIND</h1>
              </div>
            </div>
          </div>
          
          <nav className="flex-1 px-4 space-y-2">
            {[
              { icon: <LayoutDashboard size={20}/>, name: 'Dashboard' },
              { icon: <Package size={20}/>, name: 'Inventory' },
              { icon: <Users size={20}/>, name: 'Suppliers' },
              { icon: <FileText size={20}/>, name: 'Reports' },
              { icon: <Bell size={20}/>, name: 'Orders' },
              { icon: <Settings size={20}/>, name: 'Settings' }
            ].map(menu => (
              <button 
                key={menu.name}
                onClick={() => setActiveMenu(menu.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeMenu === menu.name ? 'text-[#d4a373] bg-[#d4a373]/10 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:bg-[#d4a373] before:rounded-r' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/30'}`}
              >
                {menu.icon} {menu.name}
              </button>
            ))}
          </nav>

          <div className="p-4 mt-auto">
            <button className="flex items-center gap-3 text-gray-500 hover:text-gray-300 px-4 py-2 text-sm font-medium">
              <LogOut size={20}/> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden bg-[#1a1b23]">
          {/* Header */}
          <header className="h-20 flex items-center justify-between px-8 border-b border-gray-800/60 bg-[#14151c]/50">
            <h2 className="text-xl font-bold text-gray-100">{activeMenu} Overview</h2>
            <div className="flex items-center gap-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="text" 
                  placeholder="Search anywhere..." 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="bg-[#1a1b23] text-gray-300 border border-gray-700/50 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#d4a373] w-64 transition-colors"
                />
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden border border-[#d4a373]">
                <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Sarah&backgroundColor=transparent" alt="User" />
              </div>
            </div>
          </header>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-8 flex flex-col">
            
            {/* ---------------- DASHBOARD TAB ---------------- */}
            {activeMenu === 'Dashboard' && (
              <div className="flex flex-col xl:flex-row gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Left Column (Stats + Table) */}
                <div className="flex-1 flex flex-col gap-6">
                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-[#242631] rounded-xl p-5 flex flex-col shadow-lg border border-gray-700/30">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-medium text-gray-400">Stock Status</h3>
                        <AlertTriangle size={14} className="text-gray-500" />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="relative w-16 h-16 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            <path strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#374151" strokeWidth="3"/>
                            <path strokeDasharray={`${safePercent}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#d4a373" strokeWidth="3"/>
                          </svg>
                          <span className="absolute text-white font-bold text-sm">{safePercent}%</span>
                        </div>
                        <div>
                          <p className="text-sm text-gray-300 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#d4a373]"></span> {safePercent}% Stocked</p>
                          <p className="text-sm text-gray-500 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-900/50"></span> {100-safePercent}% Low/Critical</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#242631] rounded-xl p-5 flex flex-col shadow-lg border border-gray-700/30">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-medium text-gray-400">Active Alerts</h3>
                        <AlertTriangle size={14} className="text-red-500" />
                      </div>
                      <div className="flex divide-x divide-gray-700">
                        <div className="flex-1">
                          <p className="text-3xl font-bold text-[#d4a373]">{warningCount}</p>
                          <p className="text-xs text-[#d4a373]">Warning</p>
                        </div>
                        <div className="flex-1 pl-4">
                          <p className="text-3xl font-bold text-red-400">{criticalCount}</p>
                          <p className="text-xs text-red-400">Critical</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#242631] rounded-xl p-5 flex flex-col shadow-lg border border-gray-700/30">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-medium text-gray-400">Today's Consumption</h3>
                        <span className="text-xs text-gray-500 flex items-center">Trend <ChevronDown size={12}/></span>
                      </div>
                      {/* Fake sparkline chart */}
                      <div className="flex-1 flex items-end justify-between px-2 pb-1 relative mt-4">
                        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
                          <path d="M0,25 C20,10 40,30 50,15 C60,5 80,25 100,10" fill="none" stroke="#d4a373" strokeWidth="2" />
                        </svg>
                        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d, i) => (
                          <span key={d} className="text-[10px] text-gray-500 z-10">{d}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Main Table */}
                  <div className="bg-[#242631] rounded-xl flex-1 flex flex-col shadow-lg border border-gray-700/30 overflow-hidden">
                    <div className="p-5 flex justify-between items-center border-b border-gray-700/30">
                      <h3 className="text-sm font-bold text-gray-200 uppercase tracking-wider">Current Stock Highlights</h3>
                      <button className="text-xs text-[#d4a373] hover:text-white transition-colors" onClick={() => setActiveMenu('Inventory')}>View All Inventory &gt;</button>
                    </div>
                    <div className="flex-1 overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="text-gray-500 border-b border-gray-700/30 bg-[#1f212a]">
                            <th className="p-4 font-normal">Item Name</th>
                            <th className="p-4 font-normal">Category</th>
                            <th className="p-4 font-normal text-right">Qty</th>
                            <th className="p-4 font-normal">Status</th>
                            <th className="p-4 font-normal text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/50">
                          {filtered.slice(0, 5).map(item => (
                            <tr key={item.id} className="hover:bg-[#2a2c39] transition-colors text-gray-300 group">
                              <td className="p-4 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full border border-gray-600"></div> {item.name}
                              </td>
                              <td className="p-4 text-gray-500">{item.category}</td>
                              <td className="p-4 text-right font-medium">{item.qty} <span className="text-gray-600 text-xs">{item.unit}</span></td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider ${
                                  item.status === 'SAFE' ? 'bg-green-900/40 text-green-500 border border-green-900/50' : 
                                  item.status === 'WARNING' ? 'bg-yellow-900/40 text-yellow-500 border border-yellow-900/50' : 
                                  'bg-red-900/40 text-red-400 border border-red-900/50'
                                }`}>
                                  {item.status}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <button onClick={() => restock(item.id)} className="text-xs text-[#d4a373] hover:text-white transition-colors">
                                  {item.status === 'SAFE' ? 'Restock' : 'ORDER NOW'}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right Sidebar (Charts) */}
                <div className="w-full xl:w-72 flex flex-col gap-6">
                  {/* Bar Chart Mockup */}
                  <div className="bg-[#242631] rounded-xl p-5 flex-1 shadow-lg border border-gray-700/30">
                    <h3 className="text-sm font-medium text-gray-200 mb-6">Inventory Usage Trends</h3>
                    <div className="flex justify-center gap-4 text-[10px] text-gray-500 mb-6">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 bg-[#8c6b4a] rounded-sm"></span> Weekly</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 bg-[#d4a373] rounded-sm"></span> Dairy</span>
                    </div>
                    <div className="flex h-32 items-end justify-between px-2 gap-2">
                      {[60, 40, 80, 50, 40, 60, 90, 70].map((h, i) => (
                        <div key={i} className={`w-4 rounded-t-sm ${i%2===0 ? 'bg-[#8c6b4a]' : 'bg-[#d4a373]'}`} style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-2 px-2">
                      <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span>
                    </div>
                  </div>

                  {/* Pie Chart Mockup */}
                  <div className="bg-[#242631] rounded-xl p-5 flex-1 shadow-lg border border-gray-700/30">
                    <h3 className="text-sm font-medium text-gray-200 mb-6">Top Spenders</h3>
                    <div className="flex justify-center items-center h-40">
                      <div className="relative w-32 h-32 rounded-full border-4 border-[#242631] bg-[conic-gradient(#8c6b4a_0_45%,#a6805c_45%_75%,#c49973_75%_90%,#e0b896_90%_100%)]">
                        <div className="absolute inset-0 m-auto w-12 h-12 bg-[#242631] rounded-full"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] text-gray-400">
                      <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#8c6b4a]"></span> Coffee 45%</div>
                      <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#a6805c]"></span> Dairy 30%</div>
                      <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#c49973]"></span> Pastries 15%</div>
                      <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#e0b896]"></span> Syrups 10%</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ---------------- INVENTORY TAB ---------------- */}
            {activeMenu === 'Inventory' && (
              <div className="flex-1 bg-[#242631] rounded-xl shadow-lg border border-gray-700/30 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-5 flex justify-between items-center border-b border-gray-700/30 bg-[#1f212a]">
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-bold text-gray-200 uppercase tracking-wider">Full Master Inventory</h3>
                    <span className="bg-gray-800 text-gray-400 text-xs px-2 py-1 rounded">{inventory.length} Items</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-gray-800 text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                      <Filter size={16} /> Filter
                    </button>
                    <button className="bg-[#d4a373] text-gray-900 hover:bg-[#e6b88b] px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2 shadow-lg shadow-[#d4a373]/20">
                      <Plus size={16} /> Add Item
                    </button>
                  </div>
                </div>
                
                <div className="flex-1 overflow-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-gray-500 border-b border-gray-700/30 bg-[#1a1b23] sticky top-0 z-10 shadow-sm">
                        <th className="p-4 font-medium uppercase tracking-wider">Item Name</th>
                        <th className="p-4 font-medium uppercase tracking-wider">SKU</th>
                        <th className="p-4 font-medium uppercase tracking-wider">Category</th>
                        <th className="p-4 font-medium uppercase tracking-wider text-right">Current Qty</th>
                        <th className="p-4 font-medium uppercase tracking-wider text-right">Reorder Point</th>
                        <th className="p-4 font-medium uppercase tracking-wider">Unit</th>
                        <th className="p-4 font-medium uppercase tracking-wider">Status</th>
                        <th className="p-4 font-medium uppercase tracking-wider text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                      {filtered.map(item => (
                        <tr key={item.id} className="hover:bg-[#2a2c39] transition-colors text-gray-300 group">
                          <td className="p-4 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-500 group-hover:text-[#d4a373] group-hover:bg-[#d4a373]/10 transition-colors">
                              <Package size={16} />
                            </div>
                            <span className="font-medium text-white">{item.name}</span>
                          </td>
                          <td className="p-4 text-gray-500 font-mono text-xs">{item.sku}</td>
                          <td className="p-4 text-gray-400">{item.category}</td>
                          <td className="p-4 text-right font-bold text-white text-base">{item.qty}</td>
                          <td className="p-4 text-right text-gray-500">{item.reorder}</td>
                          <td className="p-4 text-gray-500">{item.unit}</td>
                          <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider ${
                              item.status === 'SAFE' ? 'bg-green-900/30 text-green-500 border border-green-900/50' : 
                              item.status === 'WARNING' ? 'bg-yellow-900/30 text-yellow-500 border border-yellow-900/50' : 
                              'bg-red-900/30 text-red-400 border border-red-900/50'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {item.status === 'SAFE' ? (
                              <button onClick={() => restock(item.id)} className="text-xs text-[#d4a373] border border-[#d4a373]/30 px-3 py-1.5 rounded-md hover:bg-[#d4a373] hover:text-[#121212] transition-colors">Restock</button>
                            ) : (
                              <button onClick={() => restock(item.id)} className="text-xs bg-[#d4a373] text-[#121212] font-bold px-3 py-1.5 rounded-md hover:bg-[#e6b88b] transition-colors shadow-lg shadow-[#d4a373]/20">Order Now</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ---------------- SUPPLIERS TAB ---------------- */}
            {activeMenu === 'Suppliers' && (
              <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-24 h-24 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-600 mb-6 border border-gray-700/50">
                  <Truck size={40} />
                </div>
                <h2 className="text-2xl font-bold text-gray-200 mb-2">Supplier Management</h2>
                <p className="text-gray-500 text-center max-w-md">Connect and manage your supply chain partners directly from this portal. Coming soon in v2.0.</p>
                <button className="mt-8 bg-gray-800 text-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors">Notify Me When Ready</button>
              </div>
            )}

            {/* ---------------- REPORTS TAB ---------------- */}
            {activeMenu === 'Reports' && (
              <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-24 h-24 rounded-full bg-gray-800/50 flex items-center justify-center text-gray-600 mb-6 border border-gray-700/50">
                  <FileText size={40} />
                </div>
                <h2 className="text-2xl font-bold text-gray-200 mb-2">Financial & Stock Reports</h2>
                <p className="text-gray-500 text-center max-w-md">Generate comprehensive PDF and CSV reports for your accounting team.</p>
                <button className="mt-8 bg-[#d4a373] text-[#121212] px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-[#e6b88b] transition-colors">
                  <Download size={18} /> Export Demo Data
                </button>
              </div>
            )}

            {/* ---------------- ORDERS TAB ---------------- */}
            {activeMenu === 'Orders' && (
              <div className="flex-1 bg-[#242631] rounded-xl shadow-lg border border-gray-700/30 flex flex-col p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-lg font-bold text-gray-200 mb-6">Recent Purchase Orders</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-4 bg-[#1a1b23] border border-gray-700/50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center text-green-500">
                          <CheckCircle2 size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-200">PO-2023-0{i}84</p>
                          <p className="text-xs text-gray-500">Delivered on Oct 2{i}, 2026</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#d4a373]">$450.00</p>
                        <p className="text-xs text-gray-500">Coffee Roasters Co.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ---------------- SETTINGS TAB ---------------- */}
            {activeMenu === 'Settings' && (
              <div className="flex-1 bg-[#242631] rounded-xl shadow-lg border border-gray-700/30 p-8 max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-xl font-bold text-gray-200 mb-8 border-b border-gray-700/50 pb-4">Store Configuration</h3>
                
                <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Store Name</label>
                      <input type="text" defaultValue="The Daily Grind" className="w-full bg-[#1a1b23] border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-[#d4a373]" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Currency</label>
                      <select className="w-full bg-[#1a1b23] border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-[#d4a373]">
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>IDR (Rp)</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-[#1a1b23] p-6 rounded-xl border border-gray-700/50">
                    <div className="flex justify-between items-center mb-4">
                      <label className="block text-sm font-bold text-gray-300 uppercase tracking-wider">Low Stock Alert Threshold (%)</label>
                      <span className="bg-[#d4a373] text-[#121212] font-bold px-3 py-1 rounded-md text-sm">{alertThreshold}%</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">
                      Tentukan batas persentase (berdasarkan *Reorder Point*) di mana barang akan dilabeli sebagai <strong className="text-red-400">CRITICAL</strong>. 
                      Jika persentase digeser menjadi lebih besar, barang akan lebih cepat masuk ke status kritis.
                    </p>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={alertThreshold} 
                      onChange={(e) => setAlertThreshold(parseInt(e.target.value))}
                      className="w-full accent-[#d4a373] h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" 
                    />
                    <div className="flex justify-between text-xs text-gray-600 mt-2 font-bold">
                      <span>10%</span><span>100%</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-700/50">
                    <button className="bg-[#d4a373] text-[#121212] font-bold px-8 py-3 rounded-lg hover:bg-[#e6b88b] transition-colors shadow-lg shadow-[#d4a373]/20">
                      Save Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
