// Split & Sip: the groups controllers (Hana H)
// Read the request, call the model, send the response
import {
  getAllGroups,
  getGroupById,
  addGroup,
  updateGroup,
  removeGroup,
} from "../models/Group.js";

export async function handleGetAll(req, res) {
  res.json(await getAllGroups());
}

export async function handleGetOne(req, res) {
  const group = await getGroupById(req.params.id);
  if (!group) {
    return res.status(404).json({ error: "Group not found" });
  }
  res.json(group);
}

export async function handleCreate(req, res) {
  const data = req.body || {}; // no body sent? use an empty object
  if (!data.name || !data.members) {
    return res.status(400).json({ error: "name and members are required" });
  }
  const group = await addGroup({
    name: data.name,
    members: data.members,
    // The owner is whoever is logged in, never what the client says
    owner: req.user.id,
  });
  res.status(201).json(group);
}

export async function handleUpdate(req, res) {
  const data = req.body || {};
  if (!data.name) {
    return res.status(400).json({ error: "name is required" });
  }
  const group = await getGroupById(req.params.id);
  if (!group) {
    return res.status(404).json({ error: "Group not found" });
  }
  // Logged in is not enough: it must be YOUR group
  if (String(group.owner) !== req.user.id) {
    return res.status(403).json({ error: "This is not your group" });
  }
  const changes = { name: data.name };
  res.json(await updateGroup(req.params.id, changes));
}

export async function handleDelete(req, res) {
  const group = await getGroupById(req.params.id);
  if (!group) {
    return res.status(404).json({ error: "Group not found" });
  }
  // Logged in is not enough: it must be YOUR group
  if (String(group.owner) !== req.user.id) {
    return res.status(403).json({ error: "This is not your group" });
  }
  await removeGroup(req.params.id);
  res.status(204).end(); // done, nothing to send back
}