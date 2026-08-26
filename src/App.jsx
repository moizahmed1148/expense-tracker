import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/Header'
import TotalBalance from './components/TotalBalance'
import TotalIncome from './components/TotalIncome'
import TotalExpense from './components/TotalExpense'
import AddTransaction from './components/AddTransaction'
import TransactionHistory from './components/TransactionHistory'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <Header/>

        {/* Balance Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Net Balance */}
          <TotalBalance/>

          {/* Income */}
         <TotalIncome/>

          {/* Expense */}
          <TotalExpense/>
        </section>

        {/* Main Content: Form + List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Add Transaction Form */}
            <AddTransaction/>    

          {/* Transaction History */}
            <TransactionHistory/>

        </div>

      </div>
    </div>
  );
}

export default App
