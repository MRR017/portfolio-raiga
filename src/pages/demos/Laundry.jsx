import React, { useState } from 'react';
import { Search, CheckCircle2, ArrowLeft, Droplets, LayoutDashboard, MapPin, History, Settings, Loader2, Share, Plus, Bell, User, Clock, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const db = {
  'LR-789012': { 
    id: 'LR-789012', name: 'Sarah', date: 'Oct 26, 2023, 10:30 AM', est: 'Oct 28, 4 PM', status: 2, items: 12, price: 'Rp 65.000',
    history: [
      { step: 1, title: 'Received', time: 'Oct 26, 10:30 AM' },
      { step: 2, title: 'Washing', time: 'Oct 27, 9:15 AM' },
      { step: 3, title: 'Ironing', time: 'Pending' },
      { step: 4, title: 'Done', time: 'Ready for Pickup' }
    ]
  },
  'LR-112233': { 
    id: 'LR-112233', name: 'Sarah', date: 'Oct 24, 2023, 08:00 AM', est: 'Oct 25, 2 PM', status: 4, items: 5, price: 'Rp 35.000',
    history: [
      { step: 1, title: 'Received', time: 'Oct 24, 08:00 AM' },
      { step: 2, title: 'Washing', time: 'Oct 24, 10:15 AM' },
      { step: 3, title: 'Ironing', time: 'Oct 25, 09:00 AM' },
      { step: 4, title: 'Done', time: 'Oct 25, 01:30 PM' }
    ]
  },
  'LR-445566': { 
    id: 'LR-445566', name: 'Sarah', date: 'Oct 15, 2023, 09:00 AM', est: 'Oct 17, 1 PM', status: 4, items: 8, price: 'Rp 50.000',
    history: []
  },
};

export default function Laundry() {
  const [resi, setResi] = useState('LR-789012');
  const [result, setResult] = useState(db['LR-789012']);
  const [activeMenu, setActiveMenu] = useState('Tracks');

  const handleSearch = (e) => {
    e.preventDefault();
    if (db[resi]) {
      setResult(db[resi]);
    } else {
      setResult(null);
    }
  };

  const menuItems = [
    { id: 'Dashboard', icon: <LayoutDashboard size={20}/> },
    { id: 'Tracks', icon: <MapPin size={20}/> },
    { id: 'History', icon: <History size={20}/> },
    { id: 'Settings', icon: <Settings size={20}/> },
  ];

  return (
    <div className="min-h-screen bg-[#e8f2f9] font-sans flex items-center justify-center p-4">
      {/* Outer Mac Window Mockup */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200">
        
        {/* Fake Safari Toolbar */}
        <div className="bg-[#f0f0f0] h-12 border-b border-gray-200 flex items-center px-4 justify-between">
          <div className="flex gap-2">
            <Link to="/" title="Kembali ke Portofolio" className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-red-600 transition-colors cursor-pointer"></Link>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          </div>
          <div className="bg-white px-32 py-1 rounded-md text-xs text-gray-500 shadow-sm flex items-center gap-2 font-medium">
            🔒 laundrack.com
          </div>
          <div className="flex gap-3 text-gray-500">
            <Share size={14} /> <Plus size={14} />
          </div>
        </div>

        <div className="flex flex-1 min-h-[600px] h-[600px]">
          {/* Sidebar */}
          <aside className="w-64 bg-white border-r border-gray-100 flex flex-col p-6">
            <div className="flex items-center gap-2 text-[#46b3e6] font-bold text-xl mb-12">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100">
                <Droplets size={20} className="text-[#46b3e6]" />
              </div>
              LAUNDRACK
            </div>
            
            <nav className="flex-1 space-y-2">
              {menuItems.map(menu => (
                <button 
                  key={menu.id}
                  onClick={() => setActiveMenu(menu.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${
                    activeMenu === menu.id 
                    ? 'font-bold text-[#46b3e6] bg-[#ebf7fd]' 
                    : 'font-medium text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {menu.icon} {menu.id}
                </button>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-gray-100">
              <button 
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
                onClick={() => alert("Logout feature coming soon!")}
              >
                <User size={20}/> Logout
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 bg-[#f8fbfe] flex flex-col overflow-hidden">
            
            {/* Header */}
            <header className="px-10 py-6 flex justify-between items-center border-b border-gray-100 bg-white shrink-0">
              <h1 className="text-2xl font-bold text-gray-800">{activeMenu}</h1>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">Hi, Sarah!</p>
                  <p className="text-xs text-gray-500">Premium Member</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#d0e9f7] text-[#46b3e6] font-bold flex items-center justify-center border border-blue-100 shadow-inner">
                  SA
                </div>
              </div>
            </header>

            <div className="p-10 flex-1 overflow-y-auto flex flex-col">
              
              {/* DASHBOARD TAB */}
              {activeMenu === 'Dashboard' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-blue-50 text-blue-500 rounded-xl"><FileText size={24}/></div>
                      </div>
                      <h3 className="text-3xl font-black text-gray-800">3</h3>
                      <p className="text-gray-500 text-sm mt-1">Total Orders This Month</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-orange-50 text-orange-500 rounded-xl"><Clock size={24}/></div>
                      </div>
                      <h3 className="text-3xl font-black text-gray-800">1</h3>
                      <p className="text-gray-500 text-sm mt-1">Active / In Progress</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-green-50 text-green-500 rounded-xl"><CheckCircle2 size={24}/></div>
                      </div>
                      <h3 className="text-3xl font-black text-gray-800">2</h3>
                      <p className="text-gray-500 text-sm mt-1">Completed Orders</p>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Recent Activity</h3>
                    <div className="space-y-4">
                      {Object.values(db).slice(0,2).map(order => (
                        <div key={order.id} className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-xl border border-gray-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                              <Droplets size={18} />
                            </div>
                            <div>
                              <p className="font-bold text-gray-800">Order {order.id}</p>
                              <p className="text-xs text-gray-500">{order.date}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 text-xs font-bold rounded-full ${order.status === 4 ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                            {order.status === 4 ? 'Completed' : 'In Progress'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TRACKS TAB */}
              {activeMenu === 'Tracks' && (
                <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-3xl mx-auto">
                  <form onSubmit={handleSearch} className="w-full relative mb-8">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
                    <input 
                      type="text" 
                      value={resi}
                      onChange={(e) => setResi(e.target.value.toUpperCase())}
                      placeholder="Enter Receipt Number (e.g., LR-789012)" 
                      className="w-full bg-white border-2 border-[#d0e9f7] text-gray-800 pl-16 pr-40 py-5 rounded-full focus:outline-none focus:border-[#46b3e6] text-lg font-medium shadow-sm transition-colors"
                    />
                    <button type="submit" className="absolute right-2 top-2 bottom-2 bg-[#46b3e6] text-white px-8 rounded-full hover:bg-blue-500 font-bold transition-colors shadow-md">
                      Track Order
                    </button>
                  </form>

                  <div className="w-full bg-white rounded-[2rem] p-10 shadow-lg shadow-blue-900/5 border border-gray-100 flex flex-col md:flex-row gap-10">
                    {result ? (
                      <>
                        <div className="flex-1 border-r border-gray-100 pr-10 flex flex-col">
                          <h2 className="text-3xl font-black text-gray-800 mb-2">Order #{result.id}</h2>
                          <p className="text-gray-500 text-sm mb-10">{result.date}</p>
                          
                          <div className="mb-auto">
                            <p className="text-sm text-gray-500 mb-1">Estimated Pickup Date</p>
                            <p className="font-bold text-gray-800 text-lg">{result.est}</p>
                          </div>

                          <div className="mt-10 pt-6 border-t border-gray-100 flex justify-between">
                            <div>
                              <p className="text-sm text-gray-500 mb-1">Items</p>
                              <p className="font-bold text-gray-800">{result.items} Pcs</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-500 mb-1">Total</p>
                              <p className="font-bold text-gray-800">{result.price}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 pl-4 py-2 relative">
                          <div className="absolute left-[1.35rem] top-4 bottom-4 w-1 bg-[#e8f2f9] rounded-full"></div>
                          
                          <div className="space-y-10 relative z-10">
                            {result.history.map((item, idx) => {
                              const isDone = item.step < result.status;
                              const isCurrent = item.step === result.status;
                              const isPending = item.step > result.status;
                              
                              return (
                                <div key={idx} className="flex gap-6">
                                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-[6px] border-white shrink-0
                                    ${isDone ? 'bg-[#c3e3f7] text-[#46b3e6]' : 
                                      isCurrent ? 'bg-white shadow-md border-[#ebf7fd]' : 
                                      'bg-[#e8ecef] text-transparent'}
                                  `}>
                                    {isDone && <CheckCircle2 size={20} strokeWidth={3} />}
                                    {isCurrent && <Loader2 size={24} className="text-[#46b3e6] animate-spin" />}
                                  </div>
                                  <div className={`pt-2 ${isPending ? 'opacity-50' : ''}`}>
                                    <h4 className={`text-lg font-bold ${isCurrent ? 'text-[#06395b]' : 'text-[#487494]'}`}>{item.title}</h4>
                                    <p className="text-sm text-gray-500">{item.time}</p>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="w-full text-center py-20">
                        <div className="w-20 h-20 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Search size={32} />
                        </div>
                        <p className="text-xl text-gray-400 font-bold">Order not found.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* HISTORY TAB */}
              {activeMenu === 'History' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                        <tr>
                          <th className="p-4 font-bold">Order ID</th>
                          <th className="p-4 font-bold">Date Dropoff</th>
                          <th className="p-4 font-bold">Items</th>
                          <th className="p-4 font-bold text-right">Price</th>
                          <th className="p-4 font-bold text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {Object.values(db).map(order => (
                          <tr key={order.id} className="hover:bg-blue-50/30 transition-colors">
                            <td className="p-4 font-bold text-gray-800">{order.id}</td>
                            <td className="p-4 text-gray-500">{order.date.split(',')[0]}</td>
                            <td className="p-4 text-gray-500">{order.items} Pcs</td>
                            <td className="p-4 text-right font-bold text-gray-800">{order.price}</td>
                            <td className="p-4 text-center">
                              <span className={`px-3 py-1 text-xs font-bold rounded-full inline-block ${order.status === 4 ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                                {order.status === 4 ? 'Completed' : 'Active'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* SETTINGS TAB */}
              {activeMenu === 'Settings' && (
                <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <h2 className="text-lg font-bold text-gray-800 mb-6">Profile Settings</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-2">Full Name</label>
                        <input type="text" defaultValue="Sarah" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 text-gray-800" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-2">Phone Number</label>
                        <input type="text" defaultValue="+62 812-3456-7890" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 text-gray-800" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-2">Email</label>
                        <input type="email" defaultValue="sarah@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 text-gray-800" />
                      </div>
                      <button className="bg-[#46b3e6] text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-500 transition-colors mt-4">
                        Save Changes
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Notifications</h2>
                    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                      <div>
                        <h4 className="font-bold text-gray-800">SMS Alerts</h4>
                        <p className="text-sm text-gray-500">Receive text messages when laundry is ready.</p>
                      </div>
                      <div className="w-12 h-6 bg-[#46b3e6] rounded-full relative cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4">
                      <div>
                        <h4 className="font-bold text-gray-800">Email Receipt</h4>
                        <p className="text-sm text-gray-500">Send digital receipt to email.</p>
                      </div>
                      <div className="w-12 h-6 bg-[#46b3e6] rounded-full relative cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
