import React from 'react'
import { Calendar, Tag, Filter } from 'lucide-react'
import Select from '../common/Select'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../utils/constants'

function FilterBar({ filters, onFilterChange }) {
  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value })
  }

  const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={16} className="text-gray-500" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">기간</label>
          </div>
          <Select
            value={filters.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
            options={[
              { value: 'all', label: '전체' },
              { value: 'today', label: '오늘' },
              { value: 'week', label: '이번주' },
              { value: 'month', label: '이번달' }
            ]}
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Tag size={16} className="text-gray-500" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">카테고리</label>
          </div>
          <Select
            value={filters.category}
            onChange={(value) => handleFilterChange('category', value)}
            options={[
              { value: 'all', label: '전체' },
              ...allCategories.map(cat => ({ value: cat, label: cat }))
            ]}
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Filter size={16} className="text-gray-500" />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">구분</label>
          </div>
          <Select
            value={filters.type}
            onChange={(value) => handleFilterChange('type', value)}
            options={[
              { value: 'all', label: '전체' },
              { value: 'income', label: '수입' },
              { value: 'expense', label: '지출' }
            ]}
          />
        </div>
      </div>
    </div>
  )
}

export default FilterBar