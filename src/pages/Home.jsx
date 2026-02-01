import React from 'react'
import SummaryCards from '../components/home/SummaryCards'
import ExpenseChart from '../components/home/ExpenseChart'
import RecentTransactions from '../components/home/RecentTransactions'
import BudgetProgress from '../components/home/BudgetProgress'
import QuickAddButtons from '../components/home/QuickAddButtons'

function Home() {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <ExpenseChart />
      <BudgetProgress />
      <RecentTransactions />
      <QuickAddButtons />
    </div>
  )
}

export default Home