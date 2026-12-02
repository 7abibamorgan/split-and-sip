
import { useState } from "react";

function GoalCard({ goal, onAddMoney, onDelete }) {
  const [amount, setAmount] = useState("");

  function handleAdd() {
  const value = Number(amount);

  if (!amount || value <= 0) {
    alert("Please enter an amount greater than 0.");
    return;
  }

  onAddMoney(goal, value);
  setAmount("");
}

  return (
    <div className="card">
      <h2>{goal.title}</h2>

      <p>
        {goal.savedAmount} / {goal.targetAmount} EGP saved
      </p>

      <progress
        value={goal.savedAmount}
        max={goal.targetAmount}
      />

      <input
        type="number"
        placeholder="Amount to add"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleAdd}>Add money</button>

      <button onClick={() => onDelete(goal._id)}>Delete</button>
    </div>
  );
}

export default GoalCard;
