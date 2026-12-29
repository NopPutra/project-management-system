const express = require("express");
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deletTask,
  getMyTasks,
  updateMyTaskStatus,
} = require("../controllers/taskController");
const { authMiddleware } = require("../middleware/auth");
const checkRole = require("../middleware/roleMiddleware");

const router = express.Router();

// All project routes require authentication
router.use(authMiddleware);

// Team Member
router.get("/my-tasks", checkRole("Team Member"), getMyTasks);
router.put(
  "/my-tasks/:id/status",
  checkRole("Team Member"),
  updateMyTaskStatus,
);

router.post("/task", createTask);
router.get("/task", getAllTasks);
router.get("/task/:id", getTaskById);
router.put("/task/:id", updateTask);
router.delete("/task/:id", deletTask);

module.exports = router;
