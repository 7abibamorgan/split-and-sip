// Split & Sip: every request about payments, to our API (Hana Y)
const API = "http://localhost:3000/api/payments";

export async function getPayments() {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`GET failed: ${res.status}`);
  return res.json();
}

// "Bearer <token>": who is asking. Saved in the browser at login
function authHeader() {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
}

export async function createPayment(payment) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(payment),
  });
  if (!res.ok) throw new Error(`POST failed: ${res.status}`);
  return res.json(); // the saved payment, with its _id
}

export async function removePayment(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: authHeader(),
  });
  if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
}
