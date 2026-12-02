// Split & Sip: one hangout plan, as a card (Haneen)

function PlanCard({ plan, onDelete }) {
  return (
    <div className="card">
      <h2>{plan.title}</h2>
      <p>📍 {plan.place}</p>
      <p>📅 {plan.date}</p>
      <button onClick={() => onDelete(plan._id)}>Delete</button>
    </div>
  );
}

export default PlanCard;
