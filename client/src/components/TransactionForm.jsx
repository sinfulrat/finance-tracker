import { useState } from 'react'

function TransactionForm(props) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [type, setType] = useState('income')

function handleSubmit() {
  if (!description || !amount) {
    alert('Please fill in all fields!')
    return
  }

  const transaction = {
    id: Date.now(),
    description,
    amount: parseFloat(amount),
    category,
    type
  }

  props.addTransaction(transaction)

  // reset form fields
  setDescription('')
  setAmount('')
  setCategory('food')
  setType('income')
}

  return (
    <div>
      <h2>Add Transaction</h2>
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="food">Food</option>
        <option value="rent">Rent</option>
        <option value="salary">Salary</option>
        <option value="transport">Transport</option>
        <option value="other">Other</option>
      </select>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default TransactionForm