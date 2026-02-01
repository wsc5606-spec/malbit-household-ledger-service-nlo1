import React from 'react'
import { useNavigate } from 'react-router-dom'
import { getCategoryIcon } from '../../utils/categoryIcons'
import { formatCurrency, formatTime } from '../../utils/formatters'

function TransactionItem({ transaction }) {
  const navigate = useNavigate()
  const Icon = getCategoryIcon(transaction.category)
  const isIncome = transaction.type === 'income'

  const handleClick = () => {
    navigate(`/transaction/${transaction.id}`)
  }

  return (
    <div
      onClick={handleClick}
      className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${isIncome ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-100 dark:bg-gray-700'}`}>
          <Icon size={20} className={isIncome ? 'text-green-600' : 'text-gray-600 dark:text-gray-400'} />
        </div>
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{transaction.title}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>{transaction.category}</span>
            {transaction.memo && (
              <>
                <span>·</span>
                <span>{transaction.memo}</span>
              </>
            )}
            <span>·</span>
            <span>{formatTime(transaction.date)}</span>
          </div>
        </div>
      </div>
      <p className={`font-semibold ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
        {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
      </p>
    </div>
  )
}

export default TransactionItem