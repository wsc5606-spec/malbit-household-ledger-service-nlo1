import React from 'react'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { useTransactions } from '../../hooks/useTransactions'
import { formatCurrency } from '../../utils/formatters'

function SummaryCards() {
  const { getMonthlyStats } = useTransactions()
  const stats = getMonthlyStats()

  const cards = [
    {
      title: '이번 달 수입',
      value: stats.income,
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: '이번 달 지출',
      value: stats.expense,
      icon: TrendingDown,
      color: 'text-red-600',
      bg: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: '잔액',
      value: stats.balance,
      icon: Wallet,
      color: stats.balance >= 0 ? 'text-blue-600' : 'text-red-600',
      bg: 'bg-blue-50 dark:bg-blue-900/20'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map(({ title, value, icon: Icon, color, bg }) => (
        <div key={title} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</h3>
            <div className={`p-2 rounded-lg ${bg}`}>
              <Icon size={20} className={color} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${color}`}>{formatCurrency(value)}</p>
        </div>
      ))}
    </div>
  )
}

export default SummaryCards