import React from 'react'
import { Target } from 'lucide-react'
import { useTransactions } from '../../hooks/useTransactions'
import { formatCurrency } from '../../utils/formatters'

function BudgetProgress() {
  const { getMonthlyStats } = useTransactions()
  const stats = getMonthlyStats()
  const budget = 1000000 // 임시 예산 값
  const percentage = Math.min((stats.expense / budget) * 100, 100)
  const isOverBudget = stats.expense > budget

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <Target size={20} className="text-gray-600 dark:text-gray-400" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">이번 달 예산</h2>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">지출 / 예산</span>
          <span className={`font-medium ${isOverBudget ? 'text-red-600' : 'text-gray-900 dark:text-white'}`}>
            {formatCurrency(stats.expense)} / {formatCurrency(budget)}
          </span>
        </div>
        
        <div className="relative">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-300 ${
                isOverBudget ? 'bg-red-500' : percentage > 80 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="absolute -bottom-6 right-0 text-sm font-medium text-gray-700 dark:text-gray-300">
            {percentage.toFixed(0)}%
          </span>
        </div>
      </div>
      
      {isOverBudget && (
        <p className="mt-8 text-sm text-red-600 dark:text-red-400">
          ⚠️ 예산을 초과했습니다!
        </p>
      )}
    </div>
  )
}

export default BudgetProgress