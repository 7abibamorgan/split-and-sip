// Split & Sip: one expense, as a card (Faridah)

function ExpenseCard({ expense, user, onDelete }) {
    // Only the person who added it may delete it
    const isMine = expense.owner === user.id;
    // Each person's share
    const share = Math.round(expense.amount / expense.splitBetween.length);
  
    return (
      <div className="card">
        <h2>{expense.description}</h2>
        <p>{expense.amount} EGP, paid by {expense.paidBy}</p>
        <p>{share} EGP each: {expense.splitBetween.join(", ")}</p>
        {isMine && <button onClick={() => onDelete(expense._id)}>Delete</button>}
      </div>
    );
  }
  
  export default ExpenseCard;