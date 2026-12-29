const { default: mongoose } = require("mongoose");
const Project = require("../models/projectModel");
const User = require("../models/userModel");
const Task = require("../models/taskModel");

exports.createProject = async (req, res) => {
  try {
    const { project_name, description, start_date, end_date, members } =
      req.body;

    // Check required fields
    if (!project_name || !description || !start_date || !end_date) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    // Check dates
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return res.status(400).json({
        message: "Invalid date format",
      });
    }
    if (endDate < startDate) {
      return res.status(400).json({
        message: "End date cannot be earlier than start date",
      });
    }

    // Check members
    const memberIds = members || [];

    if (!Array.isArray(memberIds)) {
      return res.status(400).json({
        message: "Members must be an array",
      });
    }

    for (const memberId of memberIds) {
      if (!mongoose.Types.ObjectId.isValid(memberId)) {
        return res.status(400).json({
          message: "Invalid member ID",
        });
      }
    }

    const validMembers = await User.find({
      _id: { $in: memberIds },
      role: "Team Member",
    });

    if (validMembers.length !== memberIds.length) {
      return res.status(400).json({
        message: "One or more members are invalid",
      });
    }
    // Create project
    const newProject = await Project.create({
      project_name,
      description,
      start_date: startDate,
      end_date: endDate,
      manager: req.user._id,
      members: memberIds,
    });
    return res.status(201).json({
      message: "Project created successfully",
      data: newProject,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error creating project",
    });
  }
};

exports.getAllProjects = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "Project Manager") {
      filter.manager = req.user._id;
    } else {
      filter.members = req.user._id;
    }

    const projects = await Project.find(filter)
      .populate("manager", "full_name")
      .populate("members", "full_name");
    // const projects = await Project.find();

    return res.status(200).json({
      message: "Projects retrieved successfully",
      count: projects.length,
      data: projects,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error retrieving projects",
    });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        meassage: "Invalid project ID",
      });
    }

    let filter = {
      _id: id,
    };

    if (req.user.role === "Project Manager") {
      filter.manager = req.user._id;
    } else {
      filter.members = req.user._id;
    }

    const projects = await Project.findOne(filter);
    if (!projects) {
      return res.status(404).json({
        Message: "Project not found",
      });
    }
    return res.status(200).json({
      message: "Project retrieved successfully",
      data: projects,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error retrieving project",
    });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { project_name, description, start_date, end_date, members, status } =
      req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        Message: "Invalid project ID",
      });
    }

    // Find project belonging to this manager
    const project = await Project.findOne({
      _id: id,
      manager: req.user._id,
    });

    if (!project) {
      return res.status(400).json({
        message: "Project not found",
      });
    }

    // Update project name
    if (project_name !== undefined) {
      project.project_name = project_name;
    }

    // Update description
    if (description !== undefined) {
      project.description = description;
    }

    // Update start date
    if (start_date !== undefined) {
      project.start_date = new Date(start_date);
    }

    // Update end date
    if (end_date !== undefined) {
      project.end_date = new Date(end_date);
    }

    // Validate date range
    if (
      isNaN(project.start_date.getTime()) ||
      isNaN(project.end_date.getTime()) ||
      project.end_date < project.start_date
    ) {
      return res.status(400).json({
        message: "Invalid project dates",
      });
    }

    // Update members
    if (members !== undefined) {
      if (!Array.isArray(members)) {
        return res.status(400).json({
          message: "Members must be an array",
        });
      }
      for (const memberId of members) {
        if (!mongoose.Types.ObjectId.isValid(memberId)) {
          return res.status(400).json({
            message: "Invalid member ID",
          });
        }
      }
      const validMembers = await User.find({
        _id: { $in: members },
        role: "Team Member",
      });

      if (validMembers.length !== members.length) {
        return res.status(400).json({
          message: "One or more members are invalid",
        });
      }
      project.members = members;
    }

    // Update status
    if (status != undefined) {
      if (!["Planning", "In Progress", "Completed"].includes(status)) {
        return res.status(400).json({
          message: "Invalid project status",
        });
      }
      project.status = status;
    }
    await project.save();
    return res.status(200).json({
      message: "Project updated successfully",
      data: project,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error updading project",
    });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid project ID",
      });
    }
    const projects = await Project.findOneAndDelete({
      _id: id,
      manager: req.user._id,
    });

    if (!projects) {
      return res.status(404).json({
        message: "Project not found",
      });
    }
    return res.status(200).json({
      message: "Project deleted successfully",
      data: projects,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Error deleting project",
    });
  }
};

// Get My Projects (Team Member)
exports.getMyProjects = async (req, res) => {
  try {
    // Check user role
    if (req.user.role !== "Team Member") {
      return res.status(403).json({
        message: "Access denied",
      });
    }
    const projects = await Project.find({
      members: req.user._id,
    })
      .populate("manager", "full_name email")
      .populate("members", "full_name email");

    res.status(200).json({
      message: "My projects retrieved successfully",
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve projects",
      error: error.message,
    });
  }
};

// Get Manager Dashboard Statistics
exports.getManagerDashboard = async (req, res) => {
  try {
    const managerId = req.user._id;

    // 1. Get projects managed by logged-in Project Manager
    const projects = await Project.find({
      manager: managerId,
    }).select("_id");

    const projectIds = projects.map((project) => project._id);

    // 2. Count unique Team Members in Manager's projects
    const total_staff = await Project.distinct("members", {
      manager: managerId,
    }).then((memberIds) => memberIds.length);

    // 3. Get all tasks belonging to Manager's projects
    const tasks = await Task.find({
      project: { $in: projectIds },
    }).select("status deadline");

    // 4. Calculate task statistics
    const total_tasks = tasks.length;

    const pending_tasks = tasks.filter(
      (task) => task.status === "To Do",
    ).length;

    const completed_tasks = tasks.filter(
      (task) => task.status === "Completed",
    ).length;

    const overdue_tasks = tasks.filter(
      (task) =>
        task.status !== "Completed" && new Date(task.deadline) < new Date(),
    ).length;

    // 5. Return Dashboard Data
    return res.status(200).json({
      total_projects: projects.length,
      total_staff,
      total_tasks,
      pending_tasks,
      completed_tasks,
      overdue_tasks,
    });
  } catch (error) {
    console.log("Manager Dashboard Error:", error);

    return res.status(500).json({
      message: "Unable to retrieve dashboard data",
      error: error.message,
    });
  }
};
