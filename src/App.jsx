import React, { useState } from 'react';
import Navbar from './components/Navbar';
import RoommateManager from './components/Roommates/RoommateManager';
import ExpenseList from './components/Expenses/ExpenseList';
import BalanceSummary from './components/Expenses/BalanceSummary';
import ExpenseFormModal from './components/Expenses/ExpenseFormModal';
import ChoreList from './components/Chores/ChoreList';
import ChoreScoreboard from './components/Chores/ChoreScoreboard';
import ChoreFormModal from './components/Chores/ChoreFormModal';
import { useApp } from './context/AppContext';
import { Plus, CheckSquare, Sparkles } from 'lucide-react';
import TurkishLira from './components/TurkishLira';

export default function App() {
  const { roommates } = useApp();
  const [activeTab, setActiveTab] = useState('expenses'); // 'expenses', 'chores', 'roommates'

  // Expense modal states
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);

  // Chore modal states
  const [isChoreOpen, setIsChoreOpen] = useState(false);
  const [choreToEdit, setChoreToEdit] = useState(null);

  // Handlers for Expenses
  const handleOpenAddExpense = () => {
    setExpenseToEdit(null);
    setIsExpenseOpen(true);
  };

  const handleOpenEditExpense = (expense) => {
    setExpenseToEdit(expense);
    setIsExpenseOpen(true);
  };

  // Handlers for Chores
  const handleOpenAddChore = () => {
    setChoreToEdit(null);
    setIsChoreOpen(true);
  };

  const handleOpenEditChore = (chore) => {
    setChoreToEdit(chore);
    setIsChoreOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Top Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Body Container */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Roommate Empty Warning Alert */}
        {roommates.length === 0 && activeTab !== 'roommates' && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-sm flex items-center justify-between">
            <span className="font-medium">
              Sistemde kayıtlı ev arkadaşı bulunamadı. Liderlik panosu ve gider bölüşümü yapabilmek için lütfen önce ev arkadaşı ekleyin.
            </span>
            <button
              onClick={() => setActiveTab('roommates')}
              className="text-xs font-bold underline hover:text-amber-900 dark:hover:text-amber-200 ml-4 shrink-0"
            >
              Arkadaş Ekle →
            </button>
          </div>
        )}

        {/* Expenses Tab */}
        {activeTab === 'expenses' && (
          <div className="space-y-6">
            {/* Action Bar Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
              <div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <TurkishLira className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  Gider Bölüşümü
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  Ortak giderlerinizi kaydedin, bölüşümü detaylandırın ve borç özetlerini izleyin.
                </p>
              </div>
              <button
                disabled={roommates.length === 0}
                onClick={handleOpenAddExpense}
                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl font-medium shadow-md shadow-indigo-600/20 transition-all active:scale-95 text-sm sm:text-base self-start sm:self-center"
              >
                <Plus className="h-5 w-5" />
                Harcama Ekle
              </button>
            </div>

            {/* Split Screen Layout: List vs Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Expense Cards & Filters */}
              <div className="lg:col-span-2 order-2 lg:order-1">
                <ExpenseList onEditExpense={handleOpenEditExpense} />
              </div>

              {/* Right Column: Net Balances & Settlement */}
              <div className="lg:col-span-1 order-1 lg:order-2 space-y-6">
                <BalanceSummary />
              </div>
            </div>
          </div>
        )}

        {/* Chores Tab */}
        {activeTab === 'chores' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Tasks Board */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <ChoreList onEditChore={handleOpenEditChore} onOpenAddChore={handleOpenAddChore} />
            </div>

            {/* Right Column: Leaderboard Scoreboard */}
            <div className="lg:col-span-1 order-1 lg:order-2">
              <ChoreScoreboard />
            </div>
          </div>
        )}

        {/* Roommates Tab */}
        {activeTab === 'roommates' && <RoommateManager />}
      </main>

      {/* Expense Modal Portal */}
      <ExpenseFormModal
        isOpen={isExpenseOpen}
        onClose={() => setIsExpenseOpen(false)}
        expenseToEdit={expenseToEdit}
      />

      {/* Chore Modal Portal */}
      <ChoreFormModal
        isOpen={isChoreOpen}
        onClose={() => setIsChoreOpen(false)}
        choreToEdit={choreToEdit}
      />
    </div>
  );
}
