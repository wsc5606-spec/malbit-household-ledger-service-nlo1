import React, { useMemo } from 'react'
import { useTransactions } from '../../hooks/useTransactions'
import TransactionItem from './TransactionItem'
import EmptyState from '../common/EmptyState'
import { formatDate } from '../../utils/formatters'

function TransactionList({ searchQuery, filters }) {
  const { transactions } = useTransactions()

  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      // 검색 필터
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = transaction.title.toLowerCase().includes(query)
        const matchesMemo = transaction.memo?.toLowerCase().includes(query)
        const matchesCategory = transaction.category.toLowerCase().includes(query)
        if (!matchesTitle && !matchesMemo && !matchesCategory) return false
      }

      // 타입 필터
      if (filters.type !== 'all' && transaction.type !== filters.type) return false

      // 카테고리 필터
      if (filters.category !== 'all' && transaction.category !== filters.category) return false

      // 날짜 필터
      if (filters.dateRange !== 'all') {
        const transactionDate = new Date(transaction.date)
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        switch (filters.dateRange) {
          case 'today':
            const todayEnd = new Date(today)
            todayEnd.setDate(todayEnd.getDate() + 1)
            if (transactionDate < today || transactionDate >= todayEnd) return false
            break
          case 'week':
            const weekAgo = new Date(today)
            weekAgo.setDate(weekAgo.getDate() - 7)
            if (transactionDate < weekAgo) return false
            break
          case 'month':
            const monthAgo = new Date(today)
            monthAgo.setMonth(monthAgo.getMonth() - 1)
            if (transactionDate < monthAgo) return false
            break
        }
      }

      return true
    })
  }, [transactions, searchQuery, filters])

  // 날짜별 그룹화
  const groupedTransactions = useMemo(() => {
    const groups = {}
    filteredTransactions.forEach(transaction => {
      const dateKey = formatDate(transaction.date)
      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(transaction)
    })
    return groups
  }, [filteredTransactions])

  if (Object.keys(groupedTransactions).length === 0) {
    return <EmptyState message="거래내역이 없습니다" />
  }

  return (
    <div className="space-y-6">
      {Object.entries(groupedTransactions).map(([date, transactions]) => (
        <div key={date}>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">{date}</h3>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm divide-y divide-gray-200 dark:divide-gray-700">
            {transactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default TransactionList