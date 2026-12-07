import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, CreditCard, ArrowLeft, Printer, Bell, Clock, Search, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const allMenuItems = [
  { id: 1, name: 'Nasi Goreng Spesial', price: 35000, category: 'Semua Menu', image: '🍛' },
  { id: 2, name: 'Mie Goreng Seafood', price: 32000, category: 'Semua Menu', image: '🍝' },
  { id: 3, name: 'Ayam Bakar Madu', price: 45000, category: 'Lauk Pauk', image: '🍗' },
  { id: 4, name: 'Soto Ayam Asli', price: 30000, category: 'Makanan Utama', image: '🍲' },
  { id: 5, name: 'Sate Ayam Madura', price: 38000, category: 'Lauk Pauk', image: '🍢' },
  { id: 6, name: 'Gado-Gado Betawi', price: 28000, category: 'Makanan Utama', image: '🥗' },
  { id: 7, name: 'Rendang Daging', price: 55000, category: 'Lauk Pauk', image: '🥩' },
  { id: 8, name: 'Bakso Sapi Urat', price: 25000, category: 'Makanan Utama', image: '🥣' },
  { id: 9, name: 'Sambal Terasi', price: 5000, category: 'Pelengkap', image: '🌶️' },
  { id: 10, name: 'Kerupuk Udang', price: 8000, category: 'Pelengkap', image: '🍘' },
  { id: 11, name: 'Es Teh Manis', price: 10000, category: 'Minuman', image: '🍹' },
  { id: 12, name: 'Air Mineral', price: 8000, category: 'Minuman', image: '💧' },
];

const categories = ['Semua Menu', 'Makanan Utama', 'Minuman', 'Lauk Pauk', 'Pelengkap'];

export default function WarungMakan() {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Semua Menu');
  const [search, setSearch] = useState('');
  const [paid, setPaid] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [selectedMeja, setSelectedMeja] = useState('Meja 04');
  const [isMejaOpen, setIsMejaOpen] = useState(false);

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    const existing = cart.find(i => i.id === id);
    if (existing.qty === 1) {
      setCart(cart.filter(i => i.id !== id));
    } else {
      setCart(cart.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i));
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  const handlePay = () => {
    if (cart.length > 0) {
      setPaid(true);
      setTimeout(() => {
        setCart([]);
        setPaid(false);
      }, 3000);
    }
  };

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => setIsPrinting(false), 2000);
  };

  const filteredItems = allMenuItems.filter(item => 
    (activeCategory === 'Semua Menu' || item.category === activeCategory || item.category === 'Semua Menu' && activeCategory === 'Makanan Utama') &&
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans flex flex-col p-4 md:p-8">
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-600 font-bold mb-4 w-fit">
        <ArrowLeft size={20} /> Keluar dari POS
      </Link>

      <div className="flex-1 bg-white rounded-3xl shadow-2xl shadow-orange-900/10 flex flex-col overflow-hidden border-4 border-white ring-1 ring-gray-100">
        
        {/* Top Navbar */}
        <header className="bg-[#e8772e] text-white p-4 flex justify-between items-center px-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-inner">👩🏻‍🍳</div>
            <div>
              <h1 className="text-xl font-bold tracking-wide uppercase">Warung Ningrum</h1>
              <p className="text-xs text-orange-200">Kasir: Amelia | 14:32 | 26 Oct 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-64 bg-white text-gray-800 px-4 py-2 pl-10 rounded-full focus:outline-none text-sm"
              />
              <button className="absolute right-1 top-1 bottom-1 bg-[#e8772e] text-white rounded-full w-8 flex items-center justify-center"><Search size={14}/></button>
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setIsMejaOpen(!isMejaOpen)}
                className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 cursor-pointer shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors"
              >
                {selectedMeja} <ChevronDown size={14} />
              </button>
              
              {isMejaOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-3 pb-2 mb-2 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Pilih Meja
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    {['Meja 01', 'Meja 02', 'Meja 03', 'Meja 04', 'Meja 05', 'Meja 06', 'Meja 07', 'Meja 08', 'Bungkus / Takeaway'].map((meja) => (
                      <button 
                        key={meja}
                        onClick={() => {
                          setSelectedMeja(meja);
                          setIsMejaOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-orange-50 hover:text-[#e8772e] transition-colors ${selectedMeja === meja ? 'text-[#e8772e] bg-orange-50/50 font-bold' : 'text-gray-700'}`}
                      >
                        {meja}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
              <Clock size={16} className="text-[#e8772e]" /> 14:30:20
            </div>
            <button className="text-white hover:text-orange-200"><Bell size={20}/></button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Main Content Area */}
          <div className="flex-1 flex flex-col bg-white">
            {/* Categories */}
            <div className="flex gap-2 p-6 pb-2 overflow-x-auto border-b border-gray-100">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-[#e8772e] text-white' : 'text-gray-500 hover:bg-orange-50'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredItems.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                    <div className="aspect-square bg-orange-50 rounded-xl mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                      {item.image}
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm leading-tight h-10">{item.name}</h3>
                    <div className="flex justify-between items-center mt-auto pt-2">
                      <p className="text-gray-900 font-bold text-sm">Rp {item.price.toLocaleString('id-ID')}</p>
                      <button onClick={() => addToCart(item)} className="w-8 h-8 bg-[#e8772e] text-white rounded-lg flex items-center justify-center hover:bg-orange-700 transition-colors shadow-sm shadow-orange-200">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Cart */}
          <div className="w-[380px] bg-white border-l border-gray-100 flex flex-col">
            <div className="p-6 pb-4 flex justify-between items-center border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
                <p className="text-sm text-gray-500 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> 
                  Pesanan {selectedMeja}
                </p>
              </div>
              <button className="w-8 h-8 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center font-bold">...</button>
            </div>
            
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <ShoppingCart size={48} className="mb-4 opacity-20" />
                  <p className="font-medium">Belum ada pesanan</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-xl">{item.image}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                      <p className="text-gray-500 text-xs font-medium">Rp {item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200"><Minus size={12} /></button>
                      <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
                      <button onClick={() => addToCart(item)} className="w-6 h-6 bg-[#e8772e] text-white rounded-full flex items-center justify-center hover:bg-orange-700"><Plus size={12} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Summary */}
            <div className="p-6 bg-white border-t border-gray-100">
              <p className="text-sm text-gray-500 font-bold mb-4">Total items: {totalItems}</p>
              
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-gray-900">Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Pajak (10%)</span>
                  <span className="font-bold text-gray-900">Rp {tax.toLocaleString('id-ID')}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mb-6 pt-4 border-t border-dashed border-gray-200">
                <span className="text-gray-900 font-black text-lg uppercase tracking-wider">Total:</span>
                <span className="text-2xl font-black text-gray-900">Rp {total.toLocaleString('id-ID')}</span>
              </div>
              
              <div className="flex gap-4 mb-4">
                <button onClick={() => setCart([])} className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 uppercase tracking-widest text-xs">Batal</button>
                <button onClick={handlePrint} className="flex-1 py-3 bg-gray-100 text-gray-800 font-bold rounded-xl hover:bg-gray-200 uppercase tracking-widest text-xs flex justify-center items-center gap-2">
                  {isPrinting ? 'Mencetak...' : <><Printer size={16}/> Cetak Resi</>}
                </button>
              </div>
              
              {paid ? (
                <button disabled className="w-full bg-green-500 text-white font-black py-4 rounded-xl shadow-lg shadow-green-200 animate-pulse tracking-widest uppercase text-sm">
                  Lunas!
                </button>
              ) : (
                <button 
                  onClick={handlePay}
                  disabled={cart.length === 0}
                  className="w-full bg-[#e8772e] text-white font-black py-4 rounded-xl hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg shadow-orange-200 flex flex-col items-center justify-center leading-tight transition-transform active:scale-95"
                >
                  <span className="tracking-widest uppercase text-sm mb-0.5">Bayar Sekarang</span>
                  <span className="text-orange-200 text-xs font-medium">(Rp {total.toLocaleString('id-ID')})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
