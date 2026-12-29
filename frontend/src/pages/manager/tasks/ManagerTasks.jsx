import { useEffect, useState } from "react";
import { request } from "../../../util/helper";

import { Button, Input, Space, Typography, message } from "antd";

import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import ManagerTaskTable from "./ManagerTaskTable";
import ManagerTaskModal from "./ManagerTaskModal";

function ManagerTasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  // Get data
  useEffect(() => {
    getTasks();
    getProjects();
    getUsers();
  }, []);

  // Get all tasks
  const getTasks = async () => {
    setLoading(true);
    const res = await request("task", "get");

    if (Array.isArray(res)) {
      setTasks(res);
    } else if (Array.isArray(res?.data)) {
      setTasks(res.data);
    } else {
      setTasks([]);
    }
    setLoading(false);
  };

  // Get all projects
  const getProjects = async () => {
    const res = await request("project", "get");

    if (Array.isArray(res)) {
      setProjects(res);
    } else if (Array.isArray(res?.data)) {
      setProjects(res.data);
    } else {
      setProjects([]);
    }
  };

  // Get all users
  const getUsers = async () => {
    const res = await request("user", "get");

    if (Array.isArray(res)) {
      setUsers(res);
    } else if (Array.isArray(res?.data)) {
      setUsers(res.data);
    } else {
      setUsers([]);
    }
  };

  // Open Create Modal
  const handleCreate = () => {
    setEditingTask(null);

    setOpen(true);
  };

  // Open Edit Modal
  const handleEdit = (record) => {
    setEditingTask(record);

    setOpen(true);
  };

  // Close Modal
  const handleCancel = () => {
    setOpen(false);
    setEditingTask(null);
    // form.resetFields();
  };

  // Create or Update Task
  const handleSubmit = async (values) => {
    setLoading(true);

    try {
      const payload = {
        ...values,
        deadline: values.deadline ? values.deadline.toISOString() : null,
      };

      const id = editingTask?._id || editingTask?.id;

      const res = editingTask
        ? await request(`task/${id}`, "put", payload)
        : await request("task", "post", payload);

      if (res) {
        message.success(
          editingTask
            ? "Task updated successfully!"
            : "Task created successfully!",
        );

        handleCancel();
        await getTasks();
      } else {
        message.error("Unable to save task.");
      }
    } catch (error) {
      message.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Delete Task
  const handleDelete = async (id) => {
    setLoading(true);

    try {
      const res = await request(`task/${id}`, "delete");

      if (res) {
        message.success("Task deleted successfully!");
        await getTasks();
      } else {
        message.error("Unable to delete task.");
      }
    } catch (error) {
      message.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title?.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <div>
      <Space
        style={{
          width: "100%",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <Typography.Title
          level={2}
          style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          Assigned Tasks
        </Typography.Title>

        <Space>
          <Input
            placeholder="Search task title..."
            prefix={<SearchOutlined style={{ color: "#999" }} />}
            allowClear
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{
              width: 300,
              height: 40,
              borderRadius: 8,
            }}
          />

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreate}
            size="large"
            style={{
              background: "#6825d9",
              borderRadius: 8,
            }}
          >
            Create Task
          </Button>
        </Space>
      </Space>

      {/* Task Table */}
      <ManagerTaskTable
        tasks={filteredTasks}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Create / Edit Modal */}
      <ManagerTaskModal
        open={open}
        loading={loading}
        editingTask={editingTask}
        projects={projects}
        users={users}
        onCancel={handleCancel}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default ManagerTasks;
