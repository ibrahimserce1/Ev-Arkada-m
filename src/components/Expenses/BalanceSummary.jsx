import React from 'react';
import { useApp } from '../../context/AppContext';
import { calculateBalances } from '../../utils/calculateBalances';
import { formatCurrency } from '../../utils/formatters';
import { getColorClasses } from '../../utils/colorMapper';
import { TrendingUp, ArrowRight, CheckCircle2, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import TurkishLira from '../TurkishLira';

export default function BalanceSummary() {
  const { roommates, expenses } = useApp();
  const { totalExpenses, individualBalances, settlements } = calculateBalances(roommates, expenses);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
        {/* Total Spend */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-600 text-white p-6 rounded-2xl shadow-md shadow-indigo-600/10 flex items-center justify-between">
          <div className="space-y-2">
            <span className="text-indigo-100 text-xs font-semibold uppercase tracking-wider block">Grup Toplam Gideri</span>
            <span className="text-3xl font-bold block">{formatCurrency(totalExpenses)}</span>
          </div>
          <div className="p-3 bg-white/10 rounded-xl">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
        </div>

        {/* Roommates Average Share */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex items-center justify-between transition-colors">
          <div className="space-y-2">
            <span className="text-slate-400 dark:text-slate-500 text-xs font-semibold uppercase tracking-wider block">Kişi Başı Ortalama</span>
            <span className="text-3xl font-bold text-slate-800 dark:text-slate-100 block">
              {formatCurrency(roommates.length > 0 ? totalExpenses / roommates.length : 0)}
            </span>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl">
            <TurkishLira className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>

        {/* Settle Status Summary */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex items-center justify-between transition-colors sm:col-span-2 lg:col-span-1">
          <div className="space-y-2">
            <span className="text-slate-400 dark:text-slate-500 text-xs font-semibold uppercase tracking-wider block">Bekleyen Transfer</span>
            <span className="text-3xl font-bold text-slate-800 dark:text-slate-100 block">
              {settlements.length} İşlem
            </span>
          </div>
          <div className={`p-3 rounded-xl ${settlements.length === 0 ? 'bg-emerald-50 dark:bg-emerald-950/40' : 'bg-amber-50 dark:bg-amber-950/40'}`}>
            <CheckCircle2 className={`h-6 w-6 ${settlements.length === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`} />
          </div>
        </div>
      </div>

      {/* Roommates Individual Balance Cards */}
      <div>
        <h3 className="text-base font-bold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider">Kişisel Bakiye Durumları</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {individualBalances.map((item) => {
            const colorSet = getColorClasses(item.color);
            const isCreditor = item.balance > 0.01;
            const isDebtor = item.balance < -0.01;

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm transition-colors flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  {/* Name and Avatar */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white uppercase ${colorSet.bg}`}>
                      {item.name.slice(0, 2)}
                    </div>
                    <span className="font-semibold text-slate-800 dark:text-slate-100 text-base">{item.name}</span>
                  </div>

                  {/* Status Indicator */}
                  {isCreditor && (
                    <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                      Alacaklı
                    </span>
                  )}
                  {isDebtor && (
                    <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border border-rose-100 dark:border-rose-900/40">
                      <ArrowDownLeft className="h-3.5 w-3.5" />
                      Borçlu
                    </span>
                  )}
                  {!isCreditor && !isDebtor && (
                    <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                      Dengede
                    </span>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-50 dark:border-slate-800/40">
                  <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                    <span>Toplam Ödediği</span>
                    <span className="font-medium text-slate-600 dark:text-slate-300">{formatCurrency(item.paid)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                    <span>Kendi Harcama Payı</span>
                    <span className="font-medium text-slate-600 dark:text-slate-300">{formatCurrency(item.share)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-semibold pt-1">
                    <span className="text-slate-700 dark:text-slate-300">Net Bakiye</span>
                    <span className={isCreditor ? 'text-emerald-600 dark:text-emerald-400' : isDebtor ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500'}>
                      {isCreditor ? '+' : ''}{formatCurrency(item.balance)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Settle Up Details */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm transition-colors">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">Borç Hesaplaşma Planı</h3>
        <p className="text-slate-400 dark:text-slate-500 text-xs mb-6">
          Hesapların denkleşmesi için yapılması gereken en verimli para transferi listesi aşağıdadır.
        </p>

        <div className="space-y-4">
          {settlements.map((s, idx) => {
            const fromColor = getColorClasses(s.from.color);
            const toColor = getColorClasses(s.to.color);
            return (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900/60"
              >
                {/* Transfer flow */}
                <div className="flex items-center gap-3">
                  {/* Debtor */}
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white uppercase ${fromColor.bg}`}>
                      {s.from.name.slice(0, 1)}
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 text-sm">{s.from.name}</span>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="flex items-center gap-1 text-indigo-500 px-2">
                    <span className="hidden sm:inline text-[10px] uppercase font-bold tracking-wider">Öder</span>
                    <ArrowRight className="h-4.5 w-4.5 animate-pulse" />
                  </div>

                  {/* Creditor */}
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white uppercase ${toColor.bg}`}>
                      {s.to.name.slice(0, 1)}
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 text-sm">{s.to.name}</span>
                  </div>
                </div>

                {/* Amount */}
                <div className="text-base font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 px-4 py-2 border border-slate-200/50 dark:border-slate-800 rounded-xl text-center self-start sm:self-center min-w-32 shadow-sm">
                  {formatCurrency(s.amount)}
                </div>
              </div>
            );
          })}

          {settlements.length === 0 && (
            <div className="py-8 text-center bg-emerald-50/20 dark:bg-emerald-950/10 rounded-xl border border-dashed border-emerald-200 dark:border-emerald-900/50">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="font-semibold text-emerald-800 dark:text-emerald-400 text-sm">Harika! Tüm hesaplar dengede.</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-500/80 mt-0.5">Kimsenin kimseye borcu bulunmuyor.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
