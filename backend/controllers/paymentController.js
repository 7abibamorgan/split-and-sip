// Split & Sip: the payments controllers (Hana Y)
// Read the request, call the model, send the response
import {
  getAllPayments,
  getPaymentById,
  addPayment,
  removePayment,
} from "../models/Payment.js";

export async function handleGetAll(req, res) {
  res.json(await getAllPayments());
}

export async function handleCreate(req, res) {
  const data = req.body || {}; // no body sent? use an empty object
  if (!data.group || !data.from || !data.to || !data.amount) {
    return res.status(400).json({ error: "group, from, to and amount are required" });
  }
  const payment = await addPayment({
    group: data.group,
    from: data.from,
    to: data.to,
    amount: data.amount,
    // The owner is whoever is logged in, never what the client says
    owner: req.user.id,
  });
  res.status(201).json(payment);
}

export async function handleDelete(req, res) {
  const payment = await getPaymentById(req.params.id);
  if (!payment) {
    return res.status(404).json({ error: "Payment not found" });
  }
  // Logged in is not enough: it must be YOUR payment
  if (String(payment.owner) !== req.user.id) {
    return res.status(403).json({ error: "This is not your payment" });
  }
  await removePayment(req.params.id);
  res.status(204).end(); // done, nothing to send back
}
