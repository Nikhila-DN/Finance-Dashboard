import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_TRANSACTIONS } from './data/mockData';
import StatCard from './components/StatCard';
import TransactionTable from './components/TransactionTable';
import { SpendingPie, BalanceLineChart } from './components/Charts';
import { Wallet, ArrowUpRight, ArrowDownLeft, Shield, Eye, Sun, Moon } from 'lucide-react';

function App() {
  const [role, setRole] = useState('admin');
  const [searchTerm, setSearchTerm] = useState('');
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // --- CRUD FUNCTIONS ---
  const addRecord = () => {
    const date = prompt("Enter Date (YYYY-MM-DD):", new Date().toISOString().split('T')[0]);
    if (!date) return;

    const category = prompt("Enter Category (e.g., Rent, Salary, Food):");
    if (!category) return;

    const amount = prompt("Enter Amount:");
    if (!amount || isNaN(amount)) {
      alert("Please enter a valid number for amount.");
      return;
    }

    const type = prompt("Enter Type (income or expense):").toLowerCase();
    if (type !== 'income' && type !== 'expense') {
      alert("Type must be exactly 'income' or 'expense'");
      return;
    }

    const newRec = {
      id: Date.now(),
      date: date,
      amount: parseFloat(amount),
      category: category,
      type: type
    };
    
    // Adding to the beginning of the list
    setTransactions([newRec, ...transactions]);
  };

  const deleteRecord = (id) => setTransactions(transactions.filter(t => t.id !== id));
  
  const editRecord = (id) => {
    const transaction = transactions.find(t => t.id === id);
    if (!transaction) return;

    const newDate = prompt("Edit Date (YYYY-MM-DD):", transaction.date);
    const newCategory = prompt("Edit Category:", transaction.category);
    const newAmount = prompt("Edit Amount:", transaction.amount);
    const newType = prompt("Edit Type (income/expense):", transaction.type);

    // Validation Check
    if (newDate && newCategory && !isNaN(newAmount) && (newType === 'income' || newType === 'expense')) {
      setTransactions(transactions.map(t => 
        t.id === id ? { 
          ...t, 
          date: newDate,
          category: newCategory, 
          amount: parseFloat(newAmount), 
          type: newType 
        } : t
      ));
    } else {
      alert("Invalid input. Changes not saved. Ensure type is 'income' or 'expense'.");
    }
  };

  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  // Sync the 'dark' class to the <html> tag whenever state changes
 useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    // THE FIX: The 'dark' class must be on a wrapper that contains the content
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen flex flex-col md:flex-row bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-slate-900 text-white p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-bold text-blue-400">FinDash</h2>
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 text-yellow-400 transition-transform active:scale-90"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} className="text-blue-300" />}
              </button>
            </div>
            <nav className="space-y-4">
              <div className="flex items-center gap-3 bg-blue-600/20 p-3 rounded-lg text-blue-400">
                <Wallet size={20} /> <span className="font-medium">Dashboard</span>
              </div>
            </nav>
          </div>
          
          <div className="mt-auto pt-6 border-t border-slate-800">
            <p className="text-[10px] uppercase text-slate-500 font-bold mb-3 tracking-widest">Access Level</p>
            <div className="flex bg-slate-800 p-1 rounded-xl">
              <button onClick={() => setRole('admin')} className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs rounded-lg transition-all ${role === 'admin' ? 'bg-blue-600 shadow-lg' : 'hover:bg-slate-700'}`}>
                <Shield size={14}/> Admin
              </button>
              <button onClick={() => setRole('viewer')} className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs rounded-lg transition-all ${role === 'viewer' ? 'bg-blue-600 shadow-lg' : 'hover:bg-slate-700'}`}>
                <Eye size={14}/> Viewer
              </button>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <header className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Analytics</h1>
              <p className="text-slate-500 dark:text-slate-400">Manage your transactions and insights.</p>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            <StatCard title="Balance" amount={stats.balance} icon={<Wallet />} colorClass="bg-blue-500/10 text-blue-600 dark:text-blue-400" />
            <StatCard title="Income" amount={stats.income} icon={<ArrowUpRight />} colorClass="bg-green-500/10 text-green-600 dark:text-green-400" />
            <StatCard title="Expenses" amount={stats.expense} icon={<ArrowDownLeft />} colorClass="bg-red-500/10 text-red-600 dark:text-red-400" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold mb-6 flex justify-between items-center text-slate-700 dark:text-slate-200">
                Transaction History <span className="text-xs font-normal opacity-50">(Value per entry)</span>
              </h3>
              <BalanceLineChart data={transactions} isDark={isDarkMode} />
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold mb-6 text-slate-700 dark:text-slate-200">Spending by Category</h3>
              <SpendingPie data={transactions} isDark={isDarkMode} />
            </div>
          </div>

          <TransactionTable 
            transactions={transactions.filter(t => t.category.toLowerCase().includes(searchTerm.toLowerCase()))} 
            role={role} 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm}
            onAdd={addRecord}
            onDelete={deleteRecord}
            onEdit={editRecord}
          />

        </main>
      </div>
    </div>
  );
}

export default App;