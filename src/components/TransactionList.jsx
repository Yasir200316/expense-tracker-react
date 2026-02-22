function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div>
      <h3>History</h3>

      {transactions.length === 0 && <p>No transactions yet</p>}

      <ul>
        {transactions.map((item) => (
          <li key={item.id}>
            {item.text} : ₹{item.amount}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deleteTransaction(item.id)}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;