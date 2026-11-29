// Split & Sip: my groups, and a form to create one (Hana H)
import { useEffect, useState } from "react";
import GroupCard from "../components/GroupCard.jsx";
import {
  getGroups,
  createGroup,
  updateGroup,
  removeGroup,
} from "../api/groups.js";

function GroupsPage({ user }) {
  // Empty until the API answers
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // One piece of state per input
  const [name, setName] = useState("");
  const [members, setMembers] = useState("");

  // Once, when the page opens: ask the API for the groups
  useEffect(() => {
    getGroups()
      .then((data) => setGroups(data))
      .catch(() => setError("Can't reach the API."))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    try {
      // The API saves it, and sends it back with its _id
      const saved = await createGroup({
        name: name,
        // "Habiba, Sara, Farida" becomes ["Habiba", "Sara", "Farida"]
        members: members.split(",").map((m) => m.trim()),
      });
      setGroups([...groups, saved]);
      setName("");
      setMembers("");
    } catch (err) {
      alert(`Could not save it: ${err.message}`);
    }
  }

  async function renameGroup(id, newName) {
    try {
      const updated = await updateGroup(id, { name: newName });
      // The same groups, with this one swapped for its new version
      setGroups(groups.map((g) => (g._id === id ? updated : g)));
    } catch (err) {
      alert(`Could not rename it: ${err.message}`);
    }
  }

  async function deleteGroup(id) {
    try {
      await removeGroup(id); // gone from MongoDB
      setGroups(groups.filter((g) => g._id !== id));
    } catch (err) {
      alert(`Could not delete it: ${err.message}`);
    }
  }

  // Until the API answers, show only this
  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error">{error}</p>;

  // Only the groups this user created
  const mine = groups.filter((g) => g.owner === user.id);

  // One card per group
  const cards = mine.map((group) => (
    <GroupCard
      key={group._id}
      group={group}
      onRename={renameGroup}
      onDelete={deleteGroup}
    />
  ));

  return (
    <div>
      <form className="page form" onSubmit={handleSubmit}>
        <h2>Create a group</h2>
        <label>
          Group name
          <input value={name} required
            onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Members (names, separated by commas, include yourself)
          <input value={members} required
            onChange={(e) => setMembers(e.target.value)} />
        </label>
        <button type="submit">Create group</button>
      </form>

      <h2>My groups</h2>
      {mine.length === 0 && <p>No groups yet. Create one!</p>}
      <div className="cards">{cards}</div>
    </div>
  );
}

export default GroupsPage;