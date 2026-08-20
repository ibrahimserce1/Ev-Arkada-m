import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getColorClasses } from '../../utils/colorMapper';
import { formatDate } from '../../utils/formatters';
import { Trash2, Edit2, CheckCircle2, Clock, X, RotateCcw, User, Plus, Check } from 'lucide-react';

export default function ChoreList({ onEditChore, onOpenAddChore }) {
  const { chores, roommates, completeChore, undoCompleteChore, deleteChore } = useApp();

  const [activeTab, setActiveTab] = useState('todo'); // 'todo' or 'completed'
  
  // State for completing chore (opens roommate selector modal)
  const [completingChoreId, setCompletingChoreId] = useState(null);
  const [selectedCompletedById, setSelectedCompletedById] = useState('');

  const handleOpenCompleteModal = (chore) => {
    setCompletingChoreId(chore.id);
    setSelectedCompletedById(chore.assignedId || roommates[0]?.id || '');
  };

  const handleCompleteSubmit = (e) => {
    e.preventDefault();
    if (!selectedCompletedById) return;
    completeChore(completingChoreId, selectedCompletedById);
    setCompletingChoreId(null);
  };

  const handleDelete = (id, title) => {
    if (confirm(`"${title}" görevini silmek istediğinize emin misiniz?`)) {
      deleteChore(id);
    }
  };

  const todoChores = chores.filter((c) => !c.isCompleted);
  const completedChores = chores.filter((c) => c.isCompleted);

  return (
    <div className="space-y-6">
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Clock className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            Ev İşleri Listesi
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            Ev işlerini takip edin, sırayla atayın ve kimin ne kadar iş yaptığını görün.
          </p>
        </div>
        <button
          onClick={onOpenAddChore}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium shadow-md shadow-indigo-600/20 transition-all text-sm self-start sm:self-center"
        >
          <Plus className="h-4.5 w-4.5" />
          Yeni Görev Ekle
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 dark:border-slate-800/80">
        <button
          onClick={() => setActiveTab('todo')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-medium text-sm transition-all duration-200 ${
            activeTab === 'todo'
              ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          Yapılacaklar
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
            activeTab === 'todo'
              ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}>
            {todoChores.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-medium text-sm transition-all duration-200 ${
            activeTab === 'completed'
              ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          Tamamlananlar
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
            activeTab === 'completed'
              ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}>
            {completedChores.length}
          </span>
        </button>
      </div>

      {/* Chore Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {activeTab === 'todo' ? (
          <>
            {todoChores.map((chore) => {
              const assignee = roommates.find((r) => r.id === chore.assignedId);
              const colorSet = assignee ? getColorClasses(assignee.color) : null;

              return (
                <div
                  key={chore.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between gap-4"
                >
                  <div className="space-y-2">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-base leading-tight">
                      {chore.title}
                    </h3>
                    
                    {/* Assignee Badge */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-slate-400 dark:text-slate-500">Atanan:</span>
                      {assignee ? (
                        <span className={`flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full ${colorSet.badge}`}>
                          <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-bold text-white uppercase ${colorSet.bg}`}>
                            {assignee.name.slice(0, 1)}
                          </div>
                          {assignee.name}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium italic">Atanmamış</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenCompleteModal(chore)}
                      className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm shadow-emerald-500/10 transition-all"
                      title="Tamamlandı Olarak İşaretle"
                    >
                      <Check className="h-4 w-4" />
                      Tamamla
                    </button>
                    <button
                      onClick={() => onEditChore(chore)}
                      className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all"
                      title="Düzenle"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(chore.id, chore.title)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
                      title="Sil"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {todoChores.length === 0 && (
              <div className="col-span-full bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Yapılacak iş kalmadı!</h3>
                <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
                  Her yer pırıl pırıl. Yeni bir görev eklemek ister misiniz?
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            {completedChores.map((chore) => {
              const completedBy = roommates.find((r) => r.id === chore.completedById);
              const colorSet = completedBy ? getColorClasses(completedBy.color) : null;

              return (
                <div
                  key={chore.id}
                  className="bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-5 shadow-sm flex items-center justify-between gap-4 opacity-85 hover:opacity-100 transition-opacity"
                >
                  <div className="space-y-2">
                    <h3 className="font-semibold text-slate-500 dark:text-slate-400 text-base leading-tight line-through decoration-slate-300 dark:decoration-slate-700">
                      {chore.title}
                    </h3>
                    
                    {/* Completion Info */}
                    <div className="flex flex-col gap-1 text-[11px] text-slate-400 dark:text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <span>Yapan:</span>
                        {completedBy ? (
                          <span className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${colorSet.badge}`}>
                            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-bold text-white uppercase ${colorSet.bg}`}>
                              {completedBy.name.slice(0, 1)}
                            </div>
                            {completedBy.name}
                          </span>
                        ) : chore.completedById === 'deleted' ? (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">Silinmiş Arkadaş</span>
                        ) : (
                          <span className="font-medium italic">Belirsiz</span>
                        )}
                      </div>
                      <span>Tamamlanma: {formatDate(chore.completedDate)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => undoCompleteChore(chore.id)}
                      className="flex items-center gap-1 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                      title="Geri Al"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Geri Al
                    </button>
                    <button
                      onClick={() => handleDelete(chore.id, chore.title)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
                      title="Sil"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {completedChores.length === 0 && (
              <div className="col-span-full bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-12 text-center">
                <Clock className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-slate-700 dark:text-slate-300 font-semibold text-lg">Tamamlanan görev yok</h3>
                <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
                  Henüz hiçbir görev tamamlanmadı. Başlamak için yapılacakları kontrol edin!
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Select Roommate to Complete Task Modal */}
      {completingChoreId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden transform scale-95 transition-all">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Görevi Kim Tamamladı?</h3>
              <button
                onClick={() => setCompletingChoreId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCompleteSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Tamamlayan Kişi
                </label>
                <div className="grid grid-cols-1 gap-2.5 max-h-48 overflow-y-auto pr-1">
                  {roommates.map((rm) => {
                    const colorSet = getColorClasses(rm.color);
                    const isSelected = selectedCompletedById === rm.id;
                    return (
                      <button
                        key={rm.id}
                        type="button"
                        onClick={() => setSelectedCompletedById(rm.id)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border-2 text-left transition-all ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50/10 dark:bg-emerald-950/10'
                            : 'border-slate-100 dark:border-slate-800/80 hover:border-slate-200 dark:hover:border-slate-700'
                        }`}
                      >
                        {/* Fake Checkbox */}
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                            isSelected
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'border-slate-300 dark:border-slate-750 bg-white dark:bg-slate-950'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                        </div>

                        {/* Avatar */}
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs text-white uppercase ${colorSet.bg}`}>
                          {rm.name.slice(0, 1)}
                        </div>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {rm.name}
                        </span>
                      </button>
                    );
                  })}
                  {roommates.length === 0 && (
                    <div className="text-center py-4 text-xs text-slate-400">
                      Ev arkadaşı listesinde kimse bulunmuyor.
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setCompletingChoreId(null)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-xs"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={!selectedCompletedById}
                  className="flex-1 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-semibold shadow-md shadow-emerald-500/10 transition-all text-xs"
                >
                  Onayla
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
