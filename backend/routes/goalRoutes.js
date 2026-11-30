
// Split & Sip: routes (filled in by the owner of this use case)
import express from "express";
import { requireAuth } from "../middleware/auth.js";

import {
  handleGetAll,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "../controllers/goalController.js";

const router = express.Router();

// View all savings goals
router.get("/", handleGetAll);

// Create a goal (login required)
router.post("/", requireAuth, handleCreate);

// Update a goal (login required)
router.put("/:id", requireAuth, handleUpdate);

// Delete a goal (login required)
router.delete("/:id", requireAuth, handleDelete);

export default router;
