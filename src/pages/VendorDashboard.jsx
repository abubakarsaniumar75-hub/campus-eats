import { useState, useEffect } from 'react';
import { vendorsData } from '../data/vendors';

export default function VendorDashboard() {
  const [isLive, setIsLive] = useState(true);
  const [menu, setMenu] = useState(vendorsData[0].menu);
  const [newItem, setNewItem] = useState({ name: '', price: '', description: '' });
  
  // Simulated Live Orders Data
  const [orders, setOrders] = useState([
    { id: '#ORD-9921', item: 'Jollof Rice & Chicken', customer: 'Dorm 4B - Rm 12', status: 'Preparing', time: '2m ago', amount: 6.50 },
    { id: '#ORD-9920', item: 'Beef Suya x5', customer: 'Hostel 2 - Rm 04', status: 'Pending', time: '4m ago', amount: 5.00 },
    { id: '#ORD-9919', item: 'Pounded Yam & Efo', customer: 'Block A - Rm 08', status: 'Ready', time: '8m ago', amount: 8.00 },
    { id: '#ORD-9918', item: 'Chapman (Large)', customer: 'Off-Campus - Apt 3', status: 'Delivered', time: '15m ago', amount: 3.50 },
  ]);

  // Simulated "Crazy" Live Updates
  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      setOrders(prev => prev.map(order => {
        if (order.status === 'Pending' && Math.random() > 0.7) return { ...order, status: 'Preparing' };
        if (order.status === 'Preparing' && Math.random() > 0.8) return { ...order, status: 'Ready' };
        return order;
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [isLive]);

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) return;
    setMenu([...menu, { 
      id: Date.now(), 
      name: newItem.name, 
      price: parseFloat(newItem.price), 
      description: newItem.description 
    }]);
    setNewItem({ name: '', price: '', description: '' });
  };

  const removeItem = (id) => setMenu(menu.filter(item => item.id !== id));

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200 animate-pulse';
      case 'Preparing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Ready': return 'bg-emerald-100 text-emerald-700 border-emerald-200 shadow-[0_0_10px_rgba(16,185,129,0.3)]';
      case 'Delivered': return 'bg-slate-100 text-slate-500 border-slate-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  // Fake chart data for the "Crazy" visual
  const chartData = [40, 65, 45, 80, 55, 90, 70];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* DASHBOARD HEADER */}
      <div className="bg-slate-900 text-white p-6 border-b-4 border-emerald-500">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-emerald-400 font-mono text-sm tracking-widest uppercase">System Online</span>
            </div>
            <h2 className="text-2xl font-black mt-2 tracking-tight">CAMPUS EATS <span className="text-emerald-400">COMMAND CENTER</span></h2>
            <p className="text-slate-400 text-sm mt-1">Real-time analytics and order management</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-xs text-slate-400 uppercase">Today's Revenue</p>
              <p className="text-2xl font-bold text-emerald-400">$142.50</p>
            </div>
            <button 
              onClick={() => setIsLive(!isLive)}
              className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${isLive ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-slate-700 text-slate-300'}`}
            >
              {isLive ? 'LIVE MODE: ON' : 'LIVE MODE: OFF'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        
        {/* STATS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active Orders', value: '12', sub: '+3 in last hour', color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Pending Prep', value: '4', sub: 'Avg 12m wait', color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Completed', value: '28', sub: '98% success rate', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Customer Rating', value: '4.9', sub: 'Based on 128 reviews', color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map((stat, idx) => (
            <div key={idx} className={`${stat.bg} border border-slate-200 rounded-2xl p-5 hover:shadow-lg transition-shadow`}>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className={`text-4xl font-black mt-2 ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-slate-500 mt-2 font-medium">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* MAIN GRID: ORDERS & CHART */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LIVE ORDERS FEED (Takes up 2 columns) */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-black text-lg text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                LIVE ORDER FEED
              </h3>
              <span className="text-xs font-mono text-slate-400">AUTO-REFRESHING</span>
            </div>
            <div className="divide-y divide-slate-100">
              {orders.map((order) => (
                <div key={order.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-slate-50 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-400">{order.id}</span>
                      <span className="text-xs text-slate-400">• {order.time}</span>
                    </div>
                    <p className="font-bold text-slate-900 mt-1">{order.item}</p>
                    <p className="text-xs text-slate-500">{order.customer}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-slate-900">${order.amount.toFixed(2)}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SALES CHART & TOP ITEMS (Takes up 1 column) */}
          <div className="space-y-6">
            {/* CSS Bar Chart */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-black text-slate-900 mb-4">WEEKLY REVENUE</h3>
              <div className="relative h-48 flex items-end justify-between gap-2">
                {/* Background Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  <div className="border-t border-slate-100 w-full"></div>
                  <div className="border-t border-slate-100 w-full"></div>
                  <div className="border-t border-slate-100 w-full"></div>
                  <div className="border-t border-slate-100 w-full"></div>
                  <div className="border-t border-slate-100 w-full"></div>
                </div>
                
                {/* Chart Bars */}
                {chartData.map((val, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative z-10">
                    {/* Tooltip */}
                    <div className="absolute -top-8 bg-slate-900 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      ${val * 2}
                    </div>
                    {/* Bar */}
                    <div 
                      className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg transition-all duration-700 group-hover:from-emerald-500 group-hover:to-emerald-300 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]"
                      style={{ 
                        height: `${(val / 100) * 160}px`,
                        minHeight: '20px'
                      }}
                    ></div>
                    {/* Day Label */}
                    <span className="text-[10px] font-bold text-slate-500">{days[idx]}</span>
                  </div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="mt-4 flex justify-between items-center text-xs text-slate-400">
                <span>Mon - Sun</span>
                <span className="font-mono">Total: $1,380</span>
              </div>
            </div>

            {/* Top Selling Items */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-black text-slate-900 mb-4">TOP SELLERS</h3>
              <div className="space-y-3">
                {menu.slice(0, 3).map((item, idx) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${idx === 0 ? 'bg-amber-500' : idx === 1 ? 'bg-slate-400' : 'bg-orange-400'}`}>
                        {idx + 1}
                      </span>
                      <span className="text-sm font-bold text-slate-700 truncate max-w-[120px]">{item.name}</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-600">{Math.floor(Math.random() * 50) + 20} sold</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MENU MANAGEMENT SECTION */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-xl text-slate-900">MENU CONTROL</h3>
            <span className="text-sm font-mono text-slate-400">{menu.length} ACTIVE ITEMS</span>
          </div>
          
          {/* Add Item Form */}
          <form onSubmit={addItem} className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input 
                required type="text" placeholder="Item Name" value={newItem.name}
                onChange={e => setNewItem({...newItem, name: e.target.value})}
                className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white" 
              />
              <input 
                required type="number" step="0.01" placeholder="Price ($)" value={newItem.price}
                onChange={e => setNewItem({...newItem, price: e.target.value})}
                className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white" 
              />
              <input 
                type="text" placeholder="Short Description" value={newItem.description}
                onChange={e => setNewItem({...newItem, description: e.target.value})}
                className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white md:col-span-1" 
              />
              <button type="submit" className="bg-slate-900 text-white font-bold px-4 py-2.5 rounded-lg hover:bg-emerald-600 transition-colors shadow-lg">
                + ADD TO MENU
              </button>
            </div>
          </form>

          {/* Menu List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {menu.map(item => (
              <div key={item.id} className="flex justify-between items-center p-3 border border-slate-100 rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-slate-500 truncate max-w-[200px]">{item.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-black text-emerald-600">${item.price.toFixed(2)}</span>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-slate-400 hover:text-red-500 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    REMOVE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}