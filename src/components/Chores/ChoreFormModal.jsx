import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { X, ClipboardList, User } from 'lucide-react';

export default function ChoreFormModal({ isOpen, onClose, choreToEdit }) {
  const { roommates, addChore, editChore } = useApp();

  const [title, setTitle] = useState('');
  const [assignedId, setAssignedId] = useState('auto');

  // Load existing chore for editing
  useEffect(() => {
    if (isOpen) {
      if (choreToEdit) {
        setTitle(choreToEdit.title);
        setAssignedId(choreToEdit.assignedId || '');
      } else {
        // Reset form for new chore
        setTitle('');
        setAssignedId('auto');
      }
    }
  }, [isOpen, choreToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const data = {
      title: title.trim(),
      assignedId
    };

    if (choreToEdit) {
      editChore(choreToEdit.id, data);
    } else {
      addChore(data);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden transform scale-95 transition-all">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            {choreToEdit ? 'Görevi Düzenle' : 'Yeni Görev Ekle'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Görev Adı
            </label>
            <input
              type="text"
              required
              placeholder="Örn: Bulaşık Boşalt, Çöpü Dök"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Assigned Roommate */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Atanan Kişi
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <select
                required
                value={assignedId}
                onChange={(e) => setAssignedId(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none text-sm"
              >
                {!choreToEdit && (
                  <option value="auto">Sıradaki Kişi (Otomatik)</option>
                )}
                <option value="">Atanmamış (Boş)</option>
                {roommates.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            {!choreToEdit && assignedId === 'auto' && (
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                * Bu seçenek seçildiğinde görev, sıradaki ev arkadaşına otomatik olarak sırayla atanır.
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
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
              {choreToEdit ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
