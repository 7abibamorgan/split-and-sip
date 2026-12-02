// Split & Sip: the hangout plans controllers (Haneen)
// Read the request, call the model, send the response
import {
  getAllPlans,
  getPlanById,
  addPlan,
  removePlan,
} from "../models/Plan.js";

export async function handleGetAll(req, res) {
  res.json(await getAllPlans());
}

export async function handleCreate(req, res) {
  const data = req.body || {}; // no body sent? use an empty object
  if (!data.title || !data.place || !data.date) {
    return res.status(400).json({ error: "title, place and date are required" });
  }
  const plan = await addPlan({
    title: data.title,
    place: data.place,
    date: data.date,
    // The owner is whoever is logged in, never what the client says
    owner: req.user.id,
  });
  res.status(201).json(plan);
}

export async function handleDelete(req, res) {
  const plan = await getPlanById(req.params.id);
  if (!plan) {
    return res.status(404).json({ error: "Plan not found" });
  }
  // Logged in is not enough: it must be YOUR plan
  if (String(plan.owner) !== req.user.id) {
    return res.status(403).json({ error: "This is not your plan" });
  }
  await removePlan(req.params.id);
  res.status(204).end(); // done, nothing to send back
}
