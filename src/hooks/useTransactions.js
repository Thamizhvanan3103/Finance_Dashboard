import { useState, useMemo } from 'react';

export const useTransactionsList = (transactions) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'income' | 'expense'
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'amount'
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' | 'asc'

  const filteredAndSorted = useMemo(() => {
    let result = [...transactions];

    // Filter by search query
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          (t.description && t.description.toLowerCase().includes(lowerQuery)) ||
          (t.category && t.category.toLowerCase().includes(lowerQuery))
      );
    }

    // Filter by transaction type
    if (filterType !== 'all') {
      result = result.filter((t) => t.type === filterType);
    }

    // Sort the list
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(b.date).getTime() - new Date(a.date).getTime();
      } else if (sortBy === 'amount') {
        comparison = b.amount - a.amount;
      }
      return sortOrder === 'desc' ? comparison : -comparison;
    });

    return result;
  }, [transactions, searchQuery, filterType, sortBy, sortOrder]);

  return {
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    filteredTransactions: filteredAndSorted,
  };
};
