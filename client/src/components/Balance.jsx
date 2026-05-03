function Balance(props) {
  const income = props.transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0)

  const expenses = props.transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0)

  const net = income - expenses

  return (
    <div>
      <h2>Balance</h2>
      <p>Income: {income}</p>
      <p>Expenses: {expenses}</p>
      <p>Net Balance: {net}</p>
    </div>
  )
}

export default Balance