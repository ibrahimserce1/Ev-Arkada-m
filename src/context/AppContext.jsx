import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const defaultRoommates = [
  { id: 'rm-1', name: 'Ahmet', color: 'indigo', choreCount: 0 },
  { id: 'rm-2', name: 'Mehmet', color: 'emerald', choreCount: 0 },
  { id: 'rm-3', name: 'Ayşe', color: 'rose', choreCount: 0 }
];

const defaultChores = [
  { id: 'ch-1', title: 'Çöpü Dök', assignedId: 'rm-1', isCompleted: false, completedById: null, completedDate: null },
  { id: 'ch-2', title: 'Banyo Temizliği', assignedId: 'rm-2', isCompleted: false, completedById: null, completedDate: null },
  { id: 'ch-3', title: 'Bulaşık Makinesini Boşalt', assignedId: 'rm-3', isCompleted: false, completedById: null, completedDate: null }
];

export const AppProvider = ({ children }) => {
  const [roommates, setRoommates] = useState(() => {
    const saved = localStorage.getItem('flatmate_roommates');
    return saved ? JSON.parse(saved) : defaultRoommates;
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('flatmate_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [chores, setChores] = useState(() => {
    const saved = localStorage.getItem('flatmate_chores');
    return saved ? JSON.parse(saved) : defaultChores;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('flatmate_roommates', JSON.stringify(roommates));
  }, [roommates]);

  useEffect(() => {
    localStorage.setItem('flatmate_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('flatmate_chores', JSON.stringify(chores));
  }, [chores]);

  // Roommate CRUD
  const addRoommate = (name, color) => {
    const newRoommate = {
      id: `rm-${Date.now()}`,
      name,
      color,
      choreCount: 0
    };
    setRoommates((prev) => [...prev, newRoommate]);
  };

  const deleteRoommate = (roommateId) => {
    // Clean up roommate references
    // 1. Delete roommates
    setRoommates((prev) => prev.filter((r) => r.id !== roommateId));

    // 2. Handle expenses:
    // - Remove expenses paid by this roommate
    // - Remove this roommate from the involvement list of other expenses
    // - If an expense now has 0 involved roommates, remove it
    setExpenses((prevExpenses) => {
      return prevExpenses
        .filter((exp) => exp.payerId !== roommateId) // Delete if they paid
        .map((exp) => ({
          ...exp,
          involvedIds: exp.involvedIds.filter((id) => id !== roommateId)
        }))
        .filter((exp) => exp.involvedIds.length > 0); // Delete if no one is left
    });

    // 3. Handle chores:
    // - Unassign from active chores
    // - If completed by this roommate, keep chore but set completedById to null or 'silindi'
    setChores((prevChores) => {
      return prevChores.map((chore) => {
        const updated = { ...chore };
        if (updated.assignedId === roommateId) {
          updated.assignedId = ''; // unassign
        }
        if (updated.completedById === roommateId) {
          updated.completedById = 'deleted';
        }
        return updated;
      });
    });
  };

  const updateRoommateChoreCount = (roommateId, amount) => {
    setRoommates((prev) =>
      prev.map((r) =>
        r.id === roommateId ? { ...r, choreCount: Math.max(0, r.choreCount + amount) } : r
      )
    );
  };

  // Expense CRUD
  const addExpense = (expenseData) => {
    const newExpense = {
      id: `exp-${Date.now()}`,
      ...expenseData,
      amount: parseFloat(expenseData.amount) || 0
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const editExpense = (expenseId, updatedData) => {
    setExpenses((prev) =>
      prev.map((exp) =>
        exp.id === expenseId
          ? { ...exp, ...updatedData, amount: parseFloat(updatedData.amount) || 0 }
          : exp
      )
    );
  };

  const deleteExpense = (expenseId) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== expenseId));
  };

  // Chore CRUD
  const addChore = (choreData) => {
    let assignedId = choreData.assignedId;

    // Auto assignment logic
    if (assignedId === 'auto') {
      if (roommates.length > 0) {
        // Find last chore that was assigned to a roommate
        const assignedChores = chores.filter(c => c.assignedId && c.assignedId !== 'auto');
        const lastChore = assignedChores.length > 0 ? assignedChores[assignedChores.length - 1] : null;
        const lastAssigneeId = lastChore ? lastChore.assignedId : null;
        
        const lastIndex = roommates.findIndex((r) => r.id === lastAssigneeId);
        const nextIndex = (lastIndex + 1) % roommates.length;
        assignedId = roommates[nextIndex].id;
      } else {
        assignedId = '';
      }
    }

    const newChore = {
      id: `ch-${Date.now()}`,
      title: choreData.title,
      assignedId,
      isCompleted: false,
      completedById: null,
      completedDate: null
    };
    setChores((prev) => [newChore, ...prev]);
  };

  const editChore = (choreId, updatedData) => {
    setChores((prev) =>
      prev.map((c) => (c.id === choreId ? { ...c, ...updatedData } : c))
    );
  };

  const deleteChore = (choreId) => {
    setChores((prev) => prev.filter((c) => c.id !== choreId));
  };

  const completeChore = (choreId, completedById) => {
    setChores((prev) =>
      prev.map((chore) => {
        if (chore.id === choreId) {
          // If already completed, don't change count or handles differently
          if (chore.isCompleted) return chore;
          return {
            ...chore,
            isCompleted: true,
            completedById,
            completedDate: new Date().toISOString()
          };
        }
        return chore;
      })
    );
    // Increment the roommate's completed chores count
    updateRoommateChoreCount(completedById, 1);
  };

  const undoCompleteChore = (choreId) => {
    let completedById = null;
    setChores((prev) =>
      prev.map((chore) => {
        if (chore.id === choreId && chore.isCompleted) {
          completedById = chore.completedById;
          return {
            ...chore,
            isCompleted: false,
            completedById: null,
            completedDate: null
          };
        }
        return chore;
      })
    );
    if (completedById && completedById !== 'deleted') {
      updateRoommateChoreCount(completedById, -1);
    }
  };

  return (
    <AppContext.Provider
      value={{
        roommates,
        expenses,
        chores,
        addRoommate,
        deleteRoommate,
        updateRoommateChoreCount,
        addExpense,
        editExpense,
        deleteExpense,
        addChore,
        editChore,
        deleteChore,
        completeChore,
        undoCompleteChore
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
