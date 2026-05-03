const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// temporary storage (we'll replace with PostgreSQL in Project 2)
let transactions = []

// GET all transactions
app.get('/transactions', (req, res) => {
  res.json(transactions)
})

// POST new transaction
app.post('/transactions', (req, res) => {
  const transaction = req.body
  transactions.push(transaction)
  res.json(transaction)
})

// DELETE a transaction
app.delete('/transactions/:id', (req, res) => {
  const id = parseInt(req.params.id)
  transactions = transactions.filter(t => t.id !== id)
  res.json({ message: 'Transaction deleted' })
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})