// Split & Sip: each member's balance, and marking debts as paid (Hana Y)
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getGroup } from "../api/groups.js"; // Hana H's
import { getExpenses } from "../api/expenses.js"; // Farida's
import { getPayments, createPayment, removePayment } from "../api/payments.js";

function BalancesPage({ user }) {
  // For /groups/a2/balances, groupId is "a2"
  const { groupId } = useParams();
  // Empty until the API answers
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // One piece of state per input
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  // When the page opens: ask the API for the group, expenses and payments
  useEffect(() => {
    getGroup(groupId)
      .then((data) => setGroup(data))
      .catch(() => setError("Can't reach the API."));
    getExpenses()
      .then((data) => setExpenses(data))
      .catch(() => setError("Can't reach the API."));
    getPayments()
      .then((data) => setPayments(data))
      .catch(() => setError("Can't reach the API."))
      .finally(() => setLoading(false));
  }, [groupId]);

  async function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    try {
      // The API saves it, and sends it back with its _id
      const saved = await createPayment({
        group: groupId,
        from: from,
        to: to,
        amount: Number(amount),
      });
      setPayments([...payments, saved]);
      setAmount("");
    } catch (err) {
      alert(`Could not save it: ${err.message}`);
    }
  }

  async function undoPayment(id) {
    try {
      await removePayment(id); // gone from MongoDB
      setPayments(payments.filter((p) => p._id !== id));
    } catch (err) {
      alert(`Could not undo it: ${err.message}`);
    }
  }

  // Until the API answers, show only this
  if (error) return <p className="page error">{error}</p>;
  if (loading || !group) return <p className="page">Loading...</p>;

  // Only this group's expenses and payments
  const groupExpenses = expenses.filter((e) => e.group === groupId);
  const groupPayments = payments.filter((p) => p.group === groupId);

  // One member's balance: + gets money back, - owes money
  function balanceOf(name) {
    let balance = 0;
    for (const e of groupExpenses) {
      // She paid the whole amount
      if (e.paidBy === name) balance = balance + e.amount;
      // Her share of it
      balance = balance - e.amount / e.splitBetween.length;
    }
    for (const p of groupPayments) {
      if (p.from === name) balance = balance + p.amount; // she paid back
      if (p.to === name) balance = balance - p.amount; // she got paid back
    }
    return Math.round(balance);
  }

  // One card per member, with her balance
  const balanceCards = group.members.map((member) => (
    <div className="card" key={member}>
      <h2>{member}</h2>
      <p>{balanceOf(member)} EGP</p>
    </div>
  ));

  // One option per member, for "From" and "To"
  const options = group.members.map((member) => (
    <option key={member} value={member}>{member}</option>
  ));

  // One card per payment
  const paymentCards = groupPayments.map((payment) => (
    <div className="card" key={payment._id}>
      <h2 className="settled">✅ {payment.from} paid {payment.to}</h2>
      <p>{payment.amount} EGP</p>
      {payment.owner === user.id && (
        <button onClick={() => undoPayment(payment._id)}>Undo</button>
      )}
    </div>
  ));

  return (
    <div>
      <h2>{group.name}: balances</h2>
      <p>+ means she gets money back, - means she owes money.</p>
      <div className="cards">{balanceCards}</div>

      <form className="page form" onSubmit={handleSubmit}>
        <h2>Mark a debt as paid</h2>
        <label>
          Who paid back?
          <select value={from} required onChange={(e) => setFrom(e.target.value)}>
            <option value="">Choose</option>
            {options}
          </select>
        </label>
        <label>
          To whom?
          <select value={to} required onChange={(e) => setTo(e.target.value)}>
            <option value="">Choose</option>
            {options}
          </select>
        </label>
        <label>
          Amount (EGP)
          <input type="number" value={amount} required
            onChange={(e) => setAmount(e.target.value)} />
        </label>
        <button type="submit">Mark as paid</button>
      </form>

      <h2>Payments</h2>
      {groupPayments.length === 0 && <p>No payments yet.</p>}
      <div className="cards">{paymentCards}</div>

      <p>
        <Link to={`/groups/${groupId}/expenses`}>See the expenses</Link>
        {" · "}
        <Link to="/groups">Back to my groups</Link>
      </p>
    </div>
  );
}

export default BalancesPage;
