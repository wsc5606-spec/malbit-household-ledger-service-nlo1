import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import TransactionFormComponent from '../components/transaction-form/TransactionForm'
import { ArrowLeft } from 'lucide-react'

function TransactionForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {isEdit ? '거래내역 수정' : '거래내역 추가'}
        </h1>
      </div>
      <TransactionFormComponent transactionId={id} />
    </div>
  )
}

export default TransactionForm