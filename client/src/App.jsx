import { useState } from 'react'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import Balance from './components/Balance'
import Chart from './components/Chart'

function App() {
  const [transactions, setTransactions] = useState([])

  //handlers
  function addTransaction(transaction) {
    setTransactions([...transactions, transaction])
     console.log(transactions)
  }
  function deleteTransaction(id) {
  setTransactions(transactions.filter(t => t.id !== id))
}
  function clearTransactions() {
  setTransactions([])
}

  return (
    <div>
      <h1>Finance Tracker</h1>
      <TransactionForm addTransaction={addTransaction} />
      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
        clearTransactions={clearTransactions}
        />
      <Balance transactions={transactions} />
      <Chart transactions={transactions} />
    </div>  
  )
}

export default App