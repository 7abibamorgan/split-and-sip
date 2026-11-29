// Split & Sip: one group, as a card (Hana H)
import { useState } from "react";
import { Link } from "react-router";

function GroupCard({ group, onRename, onDelete }) {
  // What is typed in the rename box
  const [newName, setNewName] = useState(group.name);

  return (
    <div className="card">
      <h2>{group.name}</h2>
      <p>{group.members.join(", ")}</p>
      <p>
        <Link to={`/groups/${group._id}/expenses`}>Expenses</Link>
        {" · "}
        <Link to={`/groups/${group._id}/balances`}>Balances</Link>
      </p>
      <input value={newName} onChange={(e) => setNewName(e.target.value)} />
      <button onClick={() => onRename(group._id, newName)}>Rename</button>
      <button onClick={() => onDelete(group._id)}>Delete</button>
    </div>
  );
}

export default GroupCard;