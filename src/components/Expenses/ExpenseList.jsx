import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getColorClasses } from '../../utils/colorMapper';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Search, Filter, Trash2, Edit2, Home, Zap, ShoppingBag, Sparkles, Tag, Calendar, User, Users } from 'lucide-react';
import TurkishLira from '../TurkishLira';

const CATEGORY_MAP = {
  'Kira': { icon: Home, colorClass: 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 border-blue-100 dark:border-blue-900/40' },
  'Fatura': { icon: Zap, colorClass: 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400 border-amber-100 dark:border-amber-900/40' },
  'Mutfak': { icon: ShoppingBag, colorClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/40' },
  'Temizlik': { icon: Sparkles, colorClass: 'bg-purple-50 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400 border-purple-100 dark:border-purple-900/40' },
  'Diğer': { icon: Tag, colorClass: 'bg-slate-50 text-slate-600 dark:bg-slate-800/40 dark:text-slate-400 border-slate-100 dark:border-slate-800' }
};

export default function ExpenseList({ onEditExpense }) {
  const { expenses, roommates, deleteExpense } = useApp();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hepsi');
  const [selectedPayer, setSelectedPayer] = useState('Hepsi');

  // Filter lists
  const filteredExpenses = expenses.filter((exp) => {
    const matchesSearch = exp.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Hepsi' || exp.category === selectedCategory;
    const matchesPayer = selectedPayer === 'Hepsi' || exp.payerId === selectedPayer;
    return matchesSearch && matchesCategory && matchesPayer;
  });

  const handleDelete = (id, title) => {
    if (confirm(`"${title}" harcamasını silmek istediğinize emin misiniz?`)) {
      deleteExpense(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search bar */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              placeholder="Harcamalarda ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="relative w-full md:w-48">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Filter className="h-4 w-4" />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm appearance-none"
            >
              <option value="Hepsi">Tüm Kategoriler</option>
              <option value="Kira">Kira</option>
              <option value="Fatura">Fatura</option>
              <option value="Mutfak">Mutfak</option>
              <option value="Temizlik">Temizlik</option>
              <option value="Diğer">Diğer</option>
            </select>
          </div>

          {/* Payer Filter */}
          <div className="relative w-full md:w-48">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="h-4 w-4" />
            </div>
            <select
              value={selectedPayer}
              onChange={(e) => setSelectedPayer(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm appearance-none"
            >
              <option value="Hepsi">Ödeyen: Herkes</option>
              {roommates.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Expense List */}
      <div className="space-y-4">
        {filteredExpenses.map((exp) => {
          const payer = roommates.find((r) => r.id === exp.payerId);
          const payerColorSet = payer ? getColorClasses(payer.color) : { bg: 'bg-slate-400', text: 'text-slate-700' };
          
          const catInfo = CATEGORY_MAP[exp.category] || CATEGORY_MAP['Diğer'];
          const CatIcon = catInfo.icon;

          const individualShare = exp.amount / (exp.involvedIds?.length || 1);

          return (
            <div
              key={exp.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                {/* Category Icon */}
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${catInfo.colorClass}`}
                >
                  <CatIcon className="h-5 w-5" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-base leading-tight">
                      {exp.title}
                    </h3>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${catInfo.colorClass}`}>
                      {exp.category}
                    </span>
                  </div>

                  {/* Metadata info */}
                  <div className="flex items-center gap-x-4 gap-y-1 text-xs text-slate-400 dark:text-slate-500 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(exp.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white uppercase ${payerColorSet.bg}`}>
                        {payer ? payer.name.slice(0, 1) : '?'}
                      </div>
                      {payer ? payer.name : 'Silinmiş Kişi'} ödedi
                    </span>
                  </div>

                  {/* Split details */}
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      Ortaklar:
                    </span>
                    <div className="flex -space-x-1.5 overflow-hidden">
                      {exp.involvedIds?.map((id) => {
                        const targetRm = roommates.find((r) => r.id === id);
                        if (!targetRm) return null;
                        const rmColor = getColorClasses(targetRm.color);
                        return (
                          <div
                            key={id}
                            className={`inline-block h-5 w-5 rounded-full text-[9px] font-bold text-white uppercase flex items-center justify-center ring-2 ring-white dark:ring-slate-900 ${rmColor.bg}`}
                            title={targetRm.name}
                          >
                            {targetRm.name.slice(0, 1)}
                          </div>
                        );
                      })}
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 ml-1">
                      (Kişi başı {formatCurrency(individualShare)})
                    </span>
                  </div>
                </div>
              </div>

              {/* Amount and Actions */}
              <div className="flex items-center justify-between md:justify-end gap-5 border-t border-slate-50 dark:border-slate-800/40 md:border-none pt-3 md:pt-0">
                <div className="text-left md:text-right">
                  <div className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-none">
                    {formatCurrency(exp.amount)}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onEditExpense(exp)}
                    className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all duration-200"
                    title="Düzenle"
                  >
                    <Edit2 className="h-4.5 w-4.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(exp.id, exp.title)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-200"
                    title="Sil"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredExpenses.length === 0 && (
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-12 text-center transition-colors">
            <TurkishLira className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Harcama bulunamadı</h3>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
              {expenses.length === 0
                ? 'Henüz hiçbir harcama girilmemiş.'
                : 'Arama kriterlerinize uygun harcama bulunmuyor.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
