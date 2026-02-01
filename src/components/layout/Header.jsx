import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Moon, Sun, Menu } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

function Header() {
  const location = useLocation()
  const { isDark, toggleTheme } = useTheme()

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return '스마트 가계부'
      case '/transactions':
        return '거래내역'
      case '/transaction/new':
        return '거래내역 추가'
      default:
        return '스마트 가계부'
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-sm z-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-primary-600 dark:text-primary-400">
            💰 {getPageTitle()}
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="테마 변경"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors md:hidden"
              aria-label="메뉴"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header