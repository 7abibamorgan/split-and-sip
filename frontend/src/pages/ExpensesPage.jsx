// Split & Sip: a group's expenses, and a form to add one (Farida)
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ExpenseCard from "../components/ExpenseCard.jsx";
import { getGroup } from "../api/groups.js"; // Hana H's
import { getExpenses, createExpense, removeExpense } from "../api/expenses.js";

function ExpensesPage({ user }) {
  // For /groups/a2/expenses, groupId is "a2"
  const { groupId } = useParams();
  // Empty until the API answers
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // One piece of state per input
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");

  // When the page opens: ask the API for the group and the expenses
  useEffect(() => {
    getGroup(groupId)
      .then((data) => setGroup(data))
      .catch(() => setError("Can't reach the API."));
    getExpenses()
      .then((data) => setExpenses(data))
      .catch(() => setError("Can't reach the API."))
      .finally(() => setLoading(false));
  }, [groupId]);

  async function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    try {
      // The API saves it, and sends it back with its _id
      const saved = await createExpense({
        group: groupId,
        description: description,
        amount: Number(amount),
        paidBy: paidBy,
        // Split equally between everyone in the group
        splitBetween: group.members,
      });
      setExpenses([...expenses, saved]);
      setDescription("");
      setAmount("");
    } catch (err) {
      alert(`Could not save it: ${err.message}`);
    }
  }

  async function deleteExpense(id) {
    try {
      await removeExpense(id); // gone from MongoDB
      setExpenses(expenses.filter((e) => e._id !== id));
    } catch (err) {
      alert(`Could not delete it: ${err.message}`);
    }
  }

  // Until the API answers, show only this
  if (error) return <p className="page error">{error}</p>;
  if (loading || !group) return <p className="page">Loading...</p>;

  // Only the expenses of this group
  const groupExpenses = expenses.filter((e) => e.group === groupId);

  // One option per member, for "Paid by"
  const options = group.members.map((member) => (
    <option key={member} value={member}>{member}</option>
  ));

  // One card per expense
  const cards = groupExpenses.map((expense) => (
    <ExpenseCard
      key={expense._id}
      expense={expense}
      user={user}
      onDelete={deleteExpense}
    />
  ));

  return (
    <div>
      <form className="page form" onSubmit={handleSubmit}>
        <h2>{group.name}: add an expense</h2>
        <label>
          What was it?
          <input value={description} required
            onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label>
          Amount (EGP)
          <input type="number" value={amount} required
            onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>
          Paid by
          <select value={paidBy} required onChange={(e) => setPaidBy(e.target.value)}>
            <option value="">Choose who paid</option>
            {options}
          </select>
        </label>
        <button type="submit">Add expense</button>
      </form>

      <p>
        <Link to={`/groups/${groupId}/balances`}>See the balances</Link>
        {" · "}
        <Link to="/groups">Back to my groups</Link>
      </p>
      {groupExpenses.length === 0 && <p>No expenses yet. Add one!</p>}
      <div className="cards">{cards}</div>
    </div>
  );
}

export default ExpensesPage;