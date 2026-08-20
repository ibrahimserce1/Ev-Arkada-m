export function calculateBalances(roommates, expenses) {
  // Initialize roommates tracking
  const balanceMap = {};
  roommates.forEach((r) => {
    balanceMap[r.id] = {
      id: r.id,
      name: r.name,
      color: r.color,
      paid: 0,
      share: 0,
      balance: 0 // paid - share
    };
  });

  let totalExpenses = 0;

  // Process expenses
  expenses.forEach((exp) => {
    const { amount, payerId, involvedIds } = exp;
    totalExpenses += amount;

    // Add to payer's paid amount (if payer still exists in the system)
    if (balanceMap[payerId]) {
      balanceMap[payerId].paid += amount;
    }

    // Distribute share to involved roommates (who still exist in the system)
    const validInvolved = involvedIds.filter((id) => balanceMap[id]);
    if (validInvolved.length > 0) {
      const sharePerPerson = amount / validInvolved.length;
      validInvolved.forEach((id) => {
        balanceMap[id].share += sharePerPerson;
      });
    }
  });

  // Calculate net balance for each roommate
  const individualBalances = Object.values(balanceMap).map((r) => {
    r.balance = r.paid - r.share;
    return r;
  });

  // Calculate settlements
  const debtors = [];
  const creditors = [];

  individualBalances.forEach((r) => {
    const rClone = { ...r };
    if (rClone.balance < -0.01) {
      debtors.push(rClone);
    } else if (rClone.balance > 0.01) {
      creditors.push(rClone);
    }
  });

  // Sort debtors ascending (most negative first)
  debtors.sort((a, b) => a.balance - b.balance);
  // Sort creditors descending (largest credit first)
  creditors.sort((a, b) => b.balance - a.balance);

  const settlements = [];

  let dIdx = 0;
  let cIdx = 0;

  while (dIdx < debtors.length && cIdx < creditors.length) {
    const debtor = debtors[dIdx];
    const creditor = creditors[cIdx];

    const debtAmount = -debtor.balance;
    const creditAmount = creditor.balance;

    const settledAmount = Math.min(debtAmount, creditAmount);

    if (settledAmount > 0.01) {
      settlements.push({
        from: { id: debtor.id, name: debtor.name, color: debtor.color },
        to: { id: creditor.id, name: creditor.name, color: creditor.color },
        amount: parseFloat(settledAmount.toFixed(2))
      });
    }

    debtor.balance += settledAmount;
    creditor.balance -= settledAmount;

    if (Math.abs(debtor.balance) < 0.01) {
      dIdx++;
    }
    if (Math.abs(creditor.balance) < 0.01) {
      cIdx++;
    }
  }

  return {
    totalExpenses,
    individualBalances,
    settlements
  };
}
