// Split & Sip: every request about hangout plans, to our API (Haneen)
const API = "http://localhost:3000/api/plans";

export async function getPlans() {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

// "Bearer <token>": who is asking. Saved in the browser at login
function authHeader() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

export async function createPlan(plan) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(plan),
  });
  if (!res.ok) throw new Error(`POST failed: ${res.status}`);
  return res.json(); // the saved plan, with its _id
}

export async function removePlan(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: authHeader(),
  });
  if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
}
