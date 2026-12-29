const express = require("express");
const {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getMyProjects,
  getManagerDashboard,
} = require("../controllers/projectController");
const { authMiddleware } = require("../middleware/auth");

const router = express.Router();

// All project routes require authentication
router.use(authMiddleware);

const checkRole = require("../middleware/roleMiddleware");

router.get("/manager", checkRole("Project Manager"), getManagerDashboard);

// Team Member
router.get("/my-projects", checkRole("Team Member"), getMyProjects);

router.post("/project", createProject);
router.get("/project", getAllProjects);
router.get("/project/:id", getProjectById);
router.put("/project/:id", updateProject);
router.delete("/project/:id", deleteProject);

module.exports = router;
