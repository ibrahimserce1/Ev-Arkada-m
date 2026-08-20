import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { getColorClasses } from '../../utils/colorMapper';
import { X, Calendar, Tag, User, Users, Check } from 'lucide-react';

const CATEGORIES = [
  { value: 'Kira', label: 'Kira' },
  { value: 'Fatura', label: 'Fatura' },
  { value: 'Mutfak', label: 'Mutfak' },
  { value: 'Temizlik', label: 'Temizlik' },
  { value: 'Diğer', label: 'Diğer' }
];

export default function ExpenseFormModal({ isOpen, onClose, expenseToEdit }) {
  const { roommates, addExpense, editExpense } = useApp();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [payerId, setPayerId] = useState('');
  const [category, setCategory] = useState('Mutfak');
  const [involvedIds, setInvolvedIds] = useState([]);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Load existing expense for editing
  useEffect(() => {
    if (isOpen) {
      if (expenseToEdit) {
        setTitle(expenseToEdit.title);
        setAmount(expenseToEdit.amount.toString());
        setPayerId(expenseToEdit.payerId);
        setCategory(expenseToEdit.category);
        setInvolvedIds(expenseToEdit.involvedIds || []);
        setDate(expenseToEdit.date || new Date().toISOString().split('T')[0]);
      } else {
        // Reset form for new expense
        setTitle('');
        setAmount('');
        setPayerId(roommates[0]?.id || '');
        setCategory('Mutfak');
        // By default, select all roommates in split
        setInvolvedIds(roommates.map((r) => r.id));
        setDate(new Date().toISOString().split('T')[0]);
      }
    }
  }, [isOpen, expenseToEdit, roommates]);

  if (!isOpen) return null;

  const handleToggleRoommate = (id) => {
    setInvolvedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setInvolvedIds(roommates.map((r) => r.id));
  };

  const handleDeselectAll = () => {
    setInvolvedIds([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;
    if (!payerId) return;
    if (involvedIds.length === 0) {
      alert('Lütfen bu harcamaya dahil olacak en az bir kişi seçin.');
      return;
    }

    const data = {
      title: title.trim(),
      amount: parsedAmount,
      payerId,
      category,
      involvedIds,
      date
    };

    if (expenseToEdit) {
      editExpense(expenseToEdit.id, data);
    } else {
      addExpense(data);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden transform scale-95 transition-all max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            {expenseToEdit ? 'Harcamayı Düzenle' : 'Yeni Harcama Ekle'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Harcama Başlığı
            </label>
            <input
              type="text"
              required
              placeholder="Örn: Mutfak Alışverişi, İnternet Faturası"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Amount and Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Tutar (₺)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <span className="text-sm font-semibold">₺</span>
                </div>
                <input
                  type="number"
                  step="0.01"
                  required
                  min="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Tarih
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Calendar className="h-4 w-4" />
                </div>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Payer and Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Ödeyen Kişi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4 w-4" />
                </div>
                <select
                  required
                  value={payerId}
                  onChange={(e) => setPayerId(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none"
                >
                  <option value="" disabled>Seçiniz</option>
                  {roommates.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Kategori
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Tag className="h-4 w-4" />
                </div>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Roommates Splitting Inclusion Checkbox List */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-slate-400" />
                Bölüşüme Dahil Olanlar
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                >
                  Tümünü Seç
                </button>
                <span className="text-slate-300 dark:text-slate-700 text-xs">|</span>
                <button
                  type="button"
                  onClick={handleDeselectAll}
                  className="text-xs text-rose-600 dark:text-rose-400 font-semibold hover:underline"
                >
                  Temizle
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              {roommates.map((rm) => {
                const colorSet = getColorClasses(rm.color);
                const isChecked = involvedIds.includes(rm.id);
                return (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => handleToggleRoommate(rm.id)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border-2 text-left transition-all ${
                      isChecked
                        ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/10'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {/* Fake Checkbox */}
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                        isChecked
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950'
                      }`}
                    >
                      {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>

                    {/* Small avatar bubble */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs text-white uppercase ${colorSet.bg}`}
                    >
                      {rm.name.slice(0, 2)}
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {rm.name}
                    </span>
                  </button>
                );
              })}

              {roommates.length === 0 && (
                <div className="col-span-full py-4 text-center text-sm text-slate-400 dark:text-slate-500">
                  Lütfen önce ev arkadaşları listesinden kişi ekleyin.
                </div>
              )}
            </div>
            
            {involvedIds.length > 0 && amount && (
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 text-right">
                Kişi başı düşen pay: <strong>₺{((parseFloat(amount) || 0) / involvedIds.length).toFixed(2)}</strong> ({involvedIds.length} kişi)
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md shadow-indigo-600/20 transition-all text-sm"
            >
              {expenseToEdit ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
