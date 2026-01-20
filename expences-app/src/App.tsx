import { useState } from 'react'
import './App.css'
import { ExpenseCard } from './components/ExpenseCard'

type TExpenseType = "food" | "tranasport" | "fun"

export interface IExpense {
  title: string,
  amount: number,
  category: TExpenseType
}

export const App = () => {
  const [expenses, setExpenses] = useState<IExpense[]>([])

  return (
    <>
      ;<div className="app">
        <h1>Expense Tracker</h1>
        {/* Input Form */}
        <div className="form">
          <input type="text" placeholder="Expense title" />
          <input type="number" placeholder="Amount" />
          <select>
            <option value="">Select category</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Fun</option>
          </select>
          <button>Add Expense</button>
        </div>
        <div className="total">Total: $42.50</div>
        {/* Expense List */}


        {expenses.map((el) => <ExpenseCard {...el}/>)}
      </div>

    </>
  )
}

