import { useEffect, useState } from "react";
import GoalCard from "../components/GoalCard.jsx";
import { getGoals, createGoal, updateGoal, removeGoal } from "../api/goals.js";

function GoalsPage({ user }) {
  // Empty until the API answers
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // One piece of state per input
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");

  // Once, when the page opens: ask the API for the goals
  useEffect(() => {
    getGoals()
      .then((data) => setGoals(data))
      .catch(() => setError("Can't reach the API."))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const saved = await createGoal({
        title: title,
        targetAmount: Number(target),
      });

      setGoals([...goals, saved]);
      setTitle("");
      setTarget("");
    } catch (err) {
      alert(`Could not save it: ${err.message}`);
    }
  }

  async function addMoney(goal, amount) {
    try {
      const updated = await updateGoal(goal._id, {
        savedAmount: goal.savedAmount + amount,
      });

      setGoals(
        goals.map((g) => (g._id === goal._id ? updated : g))
      );
    } catch (err) {
      alert(`Could not add it: ${err.message}`);
    }
  }

  async function deleteGoal(id) {
    try {
      await removeGoal(id);
      setGoals(goals.filter((g) => g._id !== id));
    } catch (err) {
      alert(`Could not delete it: ${err.message}`);
    }
  }

  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error">{error}</p>;

  // Only this user's goals
  const mine = goals.filter((g) => g.owner === user.id);

  const cards = mine.map((goal) => (
    <GoalCard
      key={goal._id}
      goal={goal}
      onAddMoney={addMoney}
      onDelete={deleteGoal}
    />
  ));

  return (
    <div>
      <form className="page form" onSubmit={handleSubmit}>
        <h2>New savings goal</h2>

        <label>
          What are you saving for?
          <input
            value={title}
            required
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label>
          Target amount (EGP)
          <input
            type="number"
            value={target}
            required
            onChange={(e) => setTarget(e.target.value)}
          />
        </label>

        <button type="submit">Create goal</button>
      </form>

      <h2>My savings goals</h2>

      {mine.length === 0 && <p>No goals yet. Add one!</p>}

      <div className="cards">{cards}</div>
    </div>
  );
}

export default GoalsPage;
