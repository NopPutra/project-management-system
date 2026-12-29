const mongoose = require("mongoose");
const Task = require("../models/taskModel");
const Project = require("../models/projectModel");
const User = require("../models/userModel");

// 1. Helper function (OUTSIDE controller)
const updateProjectStatus = async (projectId) => {
  const tasks = await Task.find({
    project: projectId,
  });

  let projectStatus = "Planning";

  if (tasks.length > 0) {
    const allCompleted = tasks.every((task) => task.status === "Completed");

    const hasStarted = tasks.some(
      (task) => task.status === "In Progress" || task.status === "Completed",
    );

    if (allCompleted) {
      projectStatus = "Completed";
    } else if (hasStarted) {
      projectStatus = "In Progress";
    }
  }

  await Project.findByIdAndUpdate(projectId, {
    status: projectStatus,
  });
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, project, assigned_to, priority, deadline } =
      req.body;

    // Only Project Manager can create tasks
    if (req.user.role !== "Project Manager") {
      return res.status(403).json({
        message: "Only Project Manager can create tasks",
      });
    }

    // Check required fields
    if (!title || !description || !project || !assigned_to || !deadline) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    // Validate IDs
    if (
      !mongoose.Types.ObjectId.isValid(project) ||
      !mongoose.Types.ObjectId.isValid(assigned_to)
    ) {
      return res.status(400).json({
        message: "Invalid project or user ID",
      });
    }

    // Check deadline
    const taskDeadline = new Date(deadline);

    if (isNaN(taskDeadline.getTime())) {
      return res.status(400).json({
        message: "Invalid deadline",
      });
    }

    // Find project belonging to this manager
    const existingProject = await Project.findOne({
      _id: project,
      manager: req.user._id,
    });

    if (!existingProject) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    // Check assigned Team Member
    const assignedUser = await User.findOne({
      _id: assigned_to,
      role: "Team Member",
    });

    if (!assignedUser) {
      return res.status(404).json({
        message: "Team Member not found",
      });
    }

    // Check whether user belongs to this project
    if (
      !existingProject.members.some(
        (memberId) => memberId.toString() === assigned_to,
      )
    ) {
      return res.status(400).json({
        message: "Team Member does not belong to this project",
      });
    }

    // Check priority
    if (
      priority !== undefined &&
      !["Low", "Medium", "High"].includes(priority)
    ) {
      return res.status(400).json({
        message: "Invalid task priority",
      });
    }

    // Create task
    const newTask = await Task.create({
      title,
      description,
      project,
      assigned_to,
      priority,
      deadline: taskDeadline,
    });

    // Automatically update Project Status
    await updateProjectStatus(project);

    return res.status(201).json({
      message: "Task created successfully",
      data: newTask,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error creating task",
    });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    let filter = {};

    // Project Manager sees tasks in projects they manage
    if (req.user.role === "Project Manager") {
      const projects = await Project.find({
        manager: req.user._id,
      }).select("_id");

      const projectIds = projects.map((project) => project._id);

      filter.project = { $in: projectIds };
    } else {
      // Team Member sees tasks assigned to them
      filter.assigned_to = req.user._id;
    }

    const tasks = await Task.find(filter)
      .populate("project", "project_name")
      .populate("assigned_to", "full_name email");

    return res.status(200).json({
      message: "Tasks retrieved successfully",
      count: tasks.length,
      data: tasks,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error retrieving task",
    });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate task ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    let filter = { _id: id };

    // Project Manager can view tasks in their projects
    if (req.user.role === "Project Manager") {
      const projects = await Project.find({
        manager: req.user._id,
      }).select("_id");

      const projectIds = projects.map((project) => project._id);

      filter.project = { $in: projectIds };
    } else {
      // Team Member can view only their assigned tasks
      filter.assigned_to = req.user._id;
    }

    const task = await Task.findOne(filter)
      .populate("project", "project_name")
      .populate("assigned_to", "full_name email");

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json({
      message: "Task retrieved successfully",
      data: task,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error retrieving task",
    });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const { title, description, assigned_to, priority, status, deadline } =
      req.body;

    // Validate task ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    // Find task
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    // Team Member can update only their own task status
    if (req.user.role === "Team Member") {
      if (task.assigned_to.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: "You can only update your own tasks",
        });
      }

      const allowedFields = ["status"];
      const requestedFields = Object.keys(req.body);

      if (requestedFields.some((field) => !allowedFields.includes(field))) {
        return res.status(403).json({
          message: "Team Members can only update task status",
        });
      }

      if (
        status === undefined ||
        !["To Do", "In Progress", "Completed"].includes(status)
      ) {
        return res.status(400).json({
          message: "Invalid task status",
        });
      }

      task.status = status;
    } else if (req.user.role === "Project Manager") {
      // Project Manager can update tasks in their own projects
      const project = await Project.findOne({
        _id: task.project,
        manager: req.user._id,
      });

      if (!project) {
        return res.status(403).json({
          message: "You cannot update this task",
        });
      }

      // Update title
      if (title !== undefined) {
        task.title = title;
      }

      // Update description
      if (description !== undefined) {
        task.description = description;
      }

      // Update assigned Team Member
      if (assigned_to !== undefined) {
        if (!mongoose.Types.ObjectId.isValid(assigned_to)) {
          return res.status(400).json({
            message: "Invalid Team Member ID",
          });
        }

        const memberExists = project.members.some(
          (memberId) => memberId.toString() === assigned_to,
        );

        if (!memberExists) {
          return res.status(400).json({
            message: "Team Member does not belong to this project",
          });
        }

        const user = await User.findOne({
          _id: assigned_to,
          role: "Team Member",
        });

        if (!user) {
          return res.status(404).json({
            message: "Team Member not found",
          });
        }

        task.assigned_to = assigned_to;
      }

      // Update priority
      if (priority !== undefined) {
        if (!["Low", "Medium", "High"].includes(priority)) {
          return res.status(400).json({
            message: "Invalid task priority",
          });
        }

        task.priority = priority;
      }

      // Update status
      if (status !== undefined) {
        if (!["To Do", "In Progress", "Completed"].includes(status)) {
          return res.status(400).json({
            message: "Invalid task status",
          });
        }

        task.status = status;
      }

      // Update deadline
      if (deadline !== undefined) {
        const newDeadline = new Date(deadline);

        if (isNaN(newDeadline.getTime())) {
          return res.status(400).json({
            message: "Invalid deadline",
          });
        }

        task.deadline = newDeadline;
      }
    } else {
      return res.status(403).json({
        message: "You do not have permission to update tasks",
      });
    }

    await task.save();

    // Automatically update Project Status
    await updateProjectStatus(task.project);

    return res.status(200).json({
      message: "Task updated successfully",
      data: task,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error updating task",
    });
  }
};

exports.deletTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Only Project Manager can delete tasks
    if (req.user.role !== "Project Manager") {
      return res.status(403).json({
        message: "Only Project Manager can delete tasks",
      });
    }

    // Validate task ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    // Find and delete task in manager's project
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    const project = await Project.findOne({
      _id: task.project,
      manager: req.user._id,
    });

    if (!project) {
      return res.status(403).json({
        message: "You cannot delete this task",
      });
    }

    await Task.findByIdAndDelete(id);

    // Automatically update Project Status
    await updateProjectStatus(task.project);

    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error deleting task",
    });
  }
};

// Get tasks assigned to logged-in Team Member
exports.getMyTasks = async (req, res) => {
  try {
    // Only Team Members can access this API
    if (req.user.role !== "Team Member") {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const tasks = await Task.find({
      assigned_to: req.user._id,
    })
      .populate("project", "project_name")
      .populate("assigned_to", "full_name email");

    return res.status(200).json({
      message: "My tasks retrieved successfully",
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Unable to retrieve tasks",
      error: error.message,
    });
  }
};

// Team Member updates their own task status
exports.updateMyTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    const allowedStatus = ["To Do", "In Progress", "Completed"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid task status",
      });
    }

    const task = await Task.findOne({
      _id: id,
      assigned_to: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    task.status = status;
    await task.save();

    // Automatically update project status
    const projectStatus = await updateProjectStatus(task.project);

    return res.status(200).json({
      message: "Task status updated successfully",
      data: task,
      projectStatus,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Unable to update task status",
      error: error.message,
    });
  }
};

// Automatically update project status based on task statuses
exports.updateProjectStatus = async (projectId) => {
  const tasks = await Task.find({ project: projectId }).select("status");

  let projectStatus = "Planning";

  if (tasks.length > 0) {
    const allCompleted = tasks.every((task) => task.status === "Completed");

    const hasInProgress = tasks.some((task) => task.status === "In Progress");

    if (allCompleted) {
      projectStatus = "Completed";
    } else if (
      hasInProgress ||
      tasks.some((task) => task.status === "Completed")
    ) {
      projectStatus = "In Progress";
    }
  }

  console.log("Updated Project Status:", projectStatus);

  await Project.findByIdAndUpdate(projectId, {
    status: projectStatus,
  });
};
