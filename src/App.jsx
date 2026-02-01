import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TransactionProvider } from './contexts/TransactionContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import TransactionList from './pages/TransactionList'
import TransactionForm from './pages/TransactionForm'

function App() {
  return (
    <ThemeProvider>
      <TransactionProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/transactions" element={<TransactionList />} />
              <Route path="/transaction/new" element={<TransactionForm />} />
              <Route path="/transaction/:id" element={<TransactionForm />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TransactionProvider>
    </ThemeProvider>
  )
}

export default App