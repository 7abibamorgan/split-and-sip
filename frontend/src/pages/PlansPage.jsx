// Split & Sip: my hangout plans, and a form to add one (Haneen)
import { useEffect, useState } from "react";
import PlanCard from "../components/PlanCard.jsx";
import { getPlans, createPlan, removePlan } from "../api/plans.js";

function PlansPage({ user }) {
  // Empty until the API answers
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // One piece of state per input
  const [title, setTitle] = useState("");
  const [place, setPlace] = useState("");
  const [date, setDate] = useState("");

  // Once, when the page opens: ask the API for the plans
  useEffect(() => {
    getPlans()
      .then((data) => setPlans(data))
      .catch(() => setError("Can't reach the API."))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    try {
      // The API saves it, and sends it back with its _id
      const saved = await createPlan({ title: title, place: place, date: date });
      setPlans((current) => [...current, saved]);
      setTitle("");
      setPlace("");
      setDate("");
    } catch (err) {
      alert(`Could not save it: ${err.message}`);
    }
  }

  async function deletePlan(id) {
    try {
      await removePlan(id); // gone from MongoDB
      setPlans((current) => current.filter((plan) => plan._id !== id));
    } catch (err) {
      alert(`Could not delete it: ${err.message}`);
    }
  }

  // Until the API answers, show only this
  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error">{error}</p>;

  // Only this user's plans
  const mine = plans.filter((p) => p.owner === user.id);

  // One card per plan
  const cards = mine.map((plan) => (
    <PlanCard key={plan._id} plan={plan} onDelete={deletePlan} />
  ));

  return (
    <div>
      <form className="page form" onSubmit={handleSubmit}>
        <h2>Plan a hangout</h2>
        <label>
          What's the plan?
          <input value={title} required
            onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>
          Where?
          <input value={place} required
            onChange={(e) => setPlace(e.target.value)} />
        </label>
        <label>
          When?
          <input type="date" value={date} required
            onChange={(e) => setDate(e.target.value)} />
        </label>
        <button type="submit">Add plan</button>
      </form>

      <h2>My hangout plans</h2>
      {mine.length === 0 && <p>No plans yet. Add one!</p>}
      <div className="cards">{cards}</div>
    </div>
  );
}

export default PlansPage;
