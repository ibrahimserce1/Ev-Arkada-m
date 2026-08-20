import React from 'react';
import { useApp } from '../../context/AppContext';
import { getColorClasses } from '../../utils/colorMapper';
import { Trophy, Award, Medal, Star, Sparkles } from 'lucide-react';

export default function ChoreScoreboard() {
  const { roommates } = useApp();

  // Sort roommates by choreCount descending
  const sortedRoommates = [...roommates].sort((a, b) => (b.choreCount || 0) - (a.choreCount || 0));

  // Find max chore count to scale progress bars
  const maxChoreCount = Math.max(...roommates.map((r) => r.choreCount || 0), 1);

  // Total completed chores
  const totalCompleted = roommates.reduce((acc, curr) => acc + (curr.choreCount || 0), 0);

  const getRankIcon = (index) => {
    switch (index) {
      case 0:
        return <Trophy className="h-6 w-6 text-amber-500 animate-bounce" />;
      case 1:
        return <Award className="h-6 w-6 text-slate-400" />;
      case 2:
        return <Medal className="h-6 w-6 text-amber-700" />;
      default:
        return <span className="text-slate-400 dark:text-slate-500 font-bold text-sm w-6 text-center">{index + 1}</span>;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Trophy className="h-5.5 w-5.5 text-amber-500" />
            Ev İşleri Çetelesi (Liderlik Panosu)
          </h3>
          <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">
            En çok görev tamamlayan ev arkadaşları sıralaması.
          </p>
        </div>
        <div className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-3.5 py-1.5 rounded-xl text-xs font-bold border border-indigo-100/50 dark:border-indigo-900/40">
          Toplam: {totalCompleted} İş
        </div>
      </div>

      <div className="space-y-4">
        {sortedRoommates.map((rm, index) => {
          const colorSet = getColorClasses(rm.color);
          const currentCount = rm.choreCount || 0;
          const percentage = (currentCount / maxChoreCount) * 100;

          return (
            <div
              key={rm.id}
              className={`flex items-center gap-4 p-4 rounded-xl border border-slate-50 dark:border-slate-800/80 transition-colors ${
                index === 0
                  ? 'bg-amber-500/5 dark:bg-amber-500/5 border-amber-200/50 dark:border-amber-900/30'
                  : 'bg-slate-50/50 dark:bg-slate-950/20'
              }`}
            >
              {/* Rank Position */}
              <div className="flex items-center justify-center shrink-0 w-8">
                {getRankIcon(index)}
              </div>

              {/* Avatar and Name */}
              <div className="flex items-center gap-3 shrink-0 min-w-28">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white uppercase ${colorSet.bg}`}>
                  {rm.name.slice(0, 1)}
                </div>
                <span className="font-semibold text-slate-700 dark:text-slate-200 text-sm">{rm.name}</span>
              </div>

              {/* Progress Bar */}
              <div className="hidden sm:block flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${colorSet.bg}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              {/* Chore Score Counter */}
              <div className="shrink-0 ml-auto flex items-center gap-2">
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {currentCount} Görev
                </span>
                {index === 0 && currentCount > 0 && (
                  <span className="hidden sm:inline-flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 px-1.5 py-0.5 rounded">
                    <Sparkles className="h-2.5 w-2.5" />
                    Lider
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {sortedRoommates.length === 0 && (
          <div className="py-8 text-center text-slate-400 dark:text-slate-500">
            Skor tablosu oluşturmak için önce ev arkadaşı ekleyin.
          </div>
        )}
      </div>
    </div>
  );
}
