export function buildCategoryTree(categories) {
  const map = new Map(categories.map(c => [c.id, { ...c, children: [] }]));
  const roots = [];
  for (const category of map.values()) {
    if (category.parentId && map.has(category.parentId) && category.parentId !== category.id) {
      map.get(category.parentId).children.push(category);
    } else roots.push(category);
  }
  return roots;
}

export function advanceRecurringDate(date, cycle) {
  const [year, month, day] = date.split('-').map(Number);
  if (cycle === 'weekly') {
    const d = new Date(year, month - 1, day + 7, 12);
    return formatLocalDate(d);
  }
  const months = cycle === 'yearly' || cycle === 'annual' ? 12 : 1;
  const targetMonth = month - 1 + months;
  const lastDay = new Date(year, targetMonth + 1, 0).getDate();
  return formatLocalDate(new Date(year, targetMonth, Math.min(day, lastDay), 12));
}

export function distributeStudyDates(chapters, startDate, examDate) {
  if (!chapters.length) return [];
  const start = new Date(`${startDate}T12:00:00`);
  const end = new Date(`${examDate || startDate}T12:00:00`);
  const days = Math.max(1, Math.floor((end - start) / 86400000) + 1);
  return chapters.map((chapter, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + Math.floor(index * days / chapters.length));
    return { ...chapter, due: formatLocalDate(date) };
  });
}

export function categoryExpenseTotals(transactions, monthPrefix) {
  const totals = {};
  for (const transaction of transactions) {
    if (transaction.type !== 'expense' || !(transaction.date || '').startsWith(monthPrefix)) continue;
    const key = transaction.category || 'Other';
    totals[key] = (totals[key] || 0) + transaction.amount;
  }
  return totals;
}

export function formatLocalDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
