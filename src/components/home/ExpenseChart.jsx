import React from 'react'
import { useTransactions } from '../../hooks/useTransactions'
import { PieChart } from 'lucide-react'

function ExpenseChart() {
  const { getCategoryStats } = useTransactions()
  const categoryStats = getCategoryStats()

  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-gray-500'
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <PieChart size={20} className="text-gray-600 dark:text-gray-400" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">카테고리별 지출</h2>
      </div>
      
      {categoryStats.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          이번 달 지출 내역이 없습니다
        </p>
      ) : (
        <div className="space-y-3">
          {categoryStats.map((category, index) => (
            <div key={category.name} className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded ${colors[index % colors.length]}`} />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{category.name}</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {category.percentage}%
                  </span>
                </div>
                <div className="mt-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${colors[index % colors.length]}`}
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ExpenseChart