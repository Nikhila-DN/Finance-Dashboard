import React, { useState } from 'react';
import { Search, Plus, Trash2, Edit3, Filter, ChevronDown } from 'lucide-react';

export default function TransactionTable({ 
  transactions, 
  role, 
  searchTerm, 
  setSearchTerm, 
  onAdd, 
  onDelete, 
  onEdit 
}) {
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [showFilter, setShowFilter] = useState(false);

  // Apply both search and type filters
  const filteredData = transactions.filter(t => {
    const matchesSearch = t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' ? true : t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-all">
      {/* Header with Search and Filter */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 md:w-72">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search category..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* NEW: Filter Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all text-sm font-medium border border-transparent focus:border-blue-500"
            >
              <Filter size={16} />
              <span className="hidden sm:inline capitalize">{filterType}</span>
              <ChevronDown size={14} className={`transition-transform ${showFilter ? 'rotate-180' : ''}`} />
            </button>

            {showFilter && (
              <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
                {['all', 'income', 'expense'].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setFilterType(type);
                      setShowFilter(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm capitalize hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors ${
                      filterType === type ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Admin Add Button */}
        {role === 'admin' && (
          <button 
            onClick={onAdd}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all font-semibold shadow-lg shadow-blue-500/20 active:scale-95"
          >
            <Plus size={18} /> Add Record
          </button>
        )}
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-right">Amount</th>
              {role === 'admin' && <th className="px-6 py-4 text-center">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredData.length > 0 ? (
              filteredData.map((t) => (
                <tr key={t.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400 text-sm">{t.date}</td>
                  <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">{t.category}</td>
                  <td className={`px-6 py-4 text-right font-bold ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                    {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                  </td>
                  {role === 'admin' && (
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onEdit(t.id)} className="p-1.5 text-slate-900 hover:text-blue-500 dark:text-white hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all">
                          <Edit3 size={16} />
                        </button>
                        <button onClick={() => onDelete(t.id)} className="p-1.5 text-slate-900 hover:text-red-500 dark:text-white hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'admin' ? 4 : 3} className="px-6 py-20 text-center text-slate-400 italic">
                  No transactions found matching your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}