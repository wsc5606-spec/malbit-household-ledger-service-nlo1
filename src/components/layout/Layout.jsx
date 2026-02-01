import React from 'react'
import Header from './Header'
import BottomNav from './BottomNav'
import { useTheme } from '../../hooks/useTheme'

function Layout({ children }) {
  const { isDark } = useTheme()

  return (
    <div className={`min-h-screen ${isDark ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <Header />
        <main className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pb-8">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}

export default Layout