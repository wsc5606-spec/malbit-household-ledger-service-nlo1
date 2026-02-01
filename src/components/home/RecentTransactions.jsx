import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, ChevronRight } from 'lucide-react'
import { useTransactions } from '../../hooks/useTransactions'
import TransactionItem from '../transactions/TransactionItem'

function RecentTransactions() {
  const { transactions } = useTransactions()
  const recentTransactions = transactions.slice(0, 5)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock size={20} className="text-gray-600 dark:text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">최근 거래내역</h2>
        </div>
        <Link
          to="/transactions"
          className="flex items-center gap-1 text-sm text-primary-600 dark:text-primary-400 hover:underline"
        >
          전체보기
          <ChevronRight size={16} />
        </Link>
      </div>
      
      {recentTransactions.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          아직 거래내역이 없습니다
        </p>
      ) : (
        <div className="space-y-3">
          {recentTransactions.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      )}
    </div>
  )
}

export default RecentTransactions