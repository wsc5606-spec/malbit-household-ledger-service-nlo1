import React, { useState } from 'react'
import TransactionListComponent from '../components/transactions/TransactionList'
import FilterBar from '../components/transactions/FilterBar'
import SearchBar from '../components/transactions/SearchBar'
import { useTransactions } from '../hooks/useTransactions'

function TransactionList() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    dateRange: 'all',
    category: 'all',
    type: 'all'
  })

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">거래내역</h1>
      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      <FilterBar filters={filters} onFilterChange={setFilters} />
      <TransactionListComponent searchQuery={searchQuery} filters={filters} />
    </div>
  )
}

export default TransactionList