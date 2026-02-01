import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Minus } from 'lucide-react'

function QuickAddButtons() {
  const navigate = useNavigate()

  const handleQuickAdd = (type) => {
    navigate('/transaction/new', { state: { type } })
  }

  return (
    <div className="fixed bottom-20 right-4 md:bottom-8 md:right-8 flex flex-col gap-3">
      <button
        onClick={() => handleQuickAdd('income')}
        className="flex items-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all transform hover:scale-105"
        aria-label="수입 추가"
      >
        <Plus size={20} />
        <span className="hidden md:inline">수입</span>
      </button>
      <button
        onClick={() => handleQuickAdd('expense')}
        className="flex items-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-all transform hover:scale-105"
        aria-label="지출 추가"
      >
        <Minus size={20} />
        <span className="hidden md:inline">지출</span>
      </button>
    </div>
  )
}

export default QuickAddButtons