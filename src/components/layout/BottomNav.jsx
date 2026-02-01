import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, List, Plus } from 'lucide-react'

function BottomNav() {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: '홈' },
    { path: '/transaction/new', icon: Plus, label: '추가' },
    { path: '/transactions', icon: List, label: '목록' }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 md:hidden">
      <div className="flex justify-around">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center py-3 px-6 transition-colors ${
                isActive
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <Icon size={24} />
              <span className="text-xs mt-1">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav