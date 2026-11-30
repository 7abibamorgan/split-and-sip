import {
  getAllGoals,
  getGoalById,
  addGoal,
  updateGoal,
  removeGoal,
} from "../models/SavingsGoals.js";

export async function handleGetAll(req, res) {
  res.json(await getAllGoals());
}

export async function handleCreate(req, res) {
  const data = req.body || {};

  if (!data.title || !data.targetAmount) {
    return res.status(400).json({
      error: "title and targetAmount are required",
    });
  }

  const goal = await addGoal({
    title: data.title,
    targetAmount: data.targetAmount,
    savedAmount: 0,
    owner: req.user.id,
  });

  res.status(201).json(goal);
}

export async function handleUpdate(req, res) {
  const data = req.body || {};

  if (!data.savedAmount) {
    return res.status(400).json({
      error: "savedAmount is required",
    });
  }

  const goal = await getGoalById(req.params.id);

  if (!goal) {
    return res.status(404).json({
      error: "Goal not found",
    });
  }

  if (String(goal.owner) !== req.user.id) {
    return res.status(403).json({
      error: "This is not your goal",
    });
  }

  const changes = { savedAmount: data.savedAmount };

  res.json(await updateGoal(req.params.id, changes));
}

export async function handleDelete(req, res) {
  const goal = await getGoalById(req.params.id);

  if (!goal) {
    return res.status(404).json({
      error: "Goal not found",
    });
  }

  if (String(goal.owner) !== req.user.id) {
    return res.status(403).json({
      error: "This is not your goal",
    });
  }

  await removeGoal(req.params.id);

  res.status(204).end();
}
