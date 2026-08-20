import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getColorClasses, COLOR_OPTIONS } from '../../utils/colorMapper';
import { Plus, Trash2, UserPlus, X, AlertTriangle, CheckSquare } from 'lucide-react';

export default function RoommateManager() {
  const { roommates, addRoommate, deleteRoommate } = useApp();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [color, setColor] = useState('indigo');
  
  // State for delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addRoommate(name.trim(), color);
    setName('');
    setColor('indigo');
    setIsAddOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      deleteRoommate(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <UserPlus className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            Ev Arkadaşlarım
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Evdeki kişileri yönetin, yeni arkadaşlar ekleyin veya kaldırın.
          </p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all active:scale-95 text-sm sm:text-base self-start sm:self-center"
        >
          <Plus className="h-5 w-5" />
          Yeni Kişi Ekle
        </button>
      </div>

      {/* Roommates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roommates.map((rm) => {
          const colorSet = getColorClasses(rm.color);
          return (
            <div
              key={rm.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all duration-300 relative group flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl text-white shadow-inner uppercase ${colorSet.bg}`}
                >
                  {rm.name.slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-lg">
                    {rm.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${colorSet.badge}`}
                    >
                      {COLOR_OPTIONS.find((c) => c.value === rm.color)?.name || rm.color}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <CheckSquare className="h-3 w-3" />
                      {rm.choreCount || 0} Görev
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <button
                onClick={() => setDeleteTarget(rm)}
                className="p-2.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-200"
                title="Kişiyi Sil"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          );
        })}

        {roommates.length === 0 && (
          <div className="col-span-full bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-12 text-center">
            <UserPlus className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Hiç ev arkadaşı yok</h3>
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-1 mb-6">
              Harcama yapabilmek ve görevleri yönetebilmek için kişi eklemelisiniz.
            </p>
            <button
              onClick={() => setIsAddOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all"
            >
              İlk Kişiyi Ekle
            </button>
          </div>
        )}
      </div>

      {/* Add Roommate Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden transform scale-95 transition-transform duration-300 animate-scale-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Yeni Ev Arkadaşı Ekle</h3>
              <button
                onClick={() => setIsAddOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Arkadaşın Adı
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Burak"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  maxLength={25}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                  Avatar Rengi
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setColor(c.value)}
                      className={`h-11 rounded-xl flex items-center justify-center border-2 transition-all relative ${
                        color === c.value
                          ? 'border-slate-800 dark:border-slate-100 scale-105 shadow-md'
                          : 'border-transparent hover:scale-102'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {color === c.value && (
                        <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md shadow-indigo-600/20 transition-all text-sm"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden transform scale-95 transition-all">
            <div className="p-6 text-center space-y-4">
              <div className="mx-auto w-14 h-14 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 rounded-full flex items-center justify-center shadow-inner">
                <AlertTriangle className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  {deleteTarget.name} silinsin mi?
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 leading-relaxed">
                  Bu işlem geri alınamaz. <strong>{deleteTarget.name}</strong> silindiğinde:
                </p>
                <ul className="text-left text-xs bg-slate-50 dark:bg-slate-950 p-4 rounded-xl text-slate-600 dark:text-slate-400 space-y-1.5 mt-3 border border-slate-100 dark:border-slate-800/80">
                  <li>• Kendisinin ödediği tüm giderler <strong>silinecektir</strong>.</li>
                  <li>• Ortak olduğu giderlerin bölüşümünden <strong>çıkarılacak</strong>, kalan ortakların borçları güncellenecektir.</li>
                  <li>• Kendisine atanan görevlerin ataması <strong>iptal edilecektir</strong>.</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3 p-6 pt-0">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm"
              >
                Vazgeç
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-medium shadow-md shadow-rose-600/20 transition-all text-sm"
              >
                Evet, Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
