// Split & Sip: the groups routes (Hana H)
import express from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "../controllers/groupController.js";

const router = express.Router();

// Anyone may look
router.get("/", handleGetAll);
router.get("/:id", handleGetOne);
// Only a logged-in user may change: requireAuth runs first
router.post("/", requireAuth, handleCreate);
router.put("/:id", requireAuth, handleUpdate);
router.delete("/:id", requireAuth, handleDelete);

export default router;