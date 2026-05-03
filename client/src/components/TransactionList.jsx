function TransactionList(props) {
  return (
    <div>
      <h2>Transactions</h2>
      <button onClick={props.clearTransactions}>Clear All</button>
      {props.transactions.map((transaction) => (
        <div key={transaction.id}>
          <span>{transaction.description}</span>
          <span>{transaction.category}</span>
          <span>{transaction.type}</span>
          <span>{transaction.amount}</span>
          <button onClick={() => props.deleteTransaction(transaction.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default TransactionList