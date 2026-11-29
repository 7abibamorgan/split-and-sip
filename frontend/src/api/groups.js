// Split & Sip: every request about groups, to our API (Hana H)
const API = "http://localhost:3000/api/groups";

export async function getGroups() {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

export async function getGroup(id) {
  const res = await fetch(`${API}/${id}`);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

// "Bearer <token>": who is asking. Saved in the browser at login
function authHeader() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

export async function createGroup(group) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(group),
  });
  if (!res.ok) throw new Error(`POST failed: ${res.status}`);
  return res.json(); // the saved group, with its _id
}

export async function updateGroup(id, changes) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(changes),
  });
  if (!res.ok) throw new Error(`PUT failed: ${res.status}`);
  return res.json(); // the group after the change
}

export async function removeGroup(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: authHeader(),
  });
  if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
}