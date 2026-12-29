import { useEffect, useState } from "react";
import { request } from "../../../util/helper";

import { Button, Input, Space, message, Typography } from "antd";

import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import ManagerProjectTable from "./ManagerProjectTable";
import ManagerProjectModal from "./ManagerProjectModal";

function ManagerProjects() {
  const [project, setProject] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");

  // Get all projects
  useEffect(() => {
    getProject();
    getUsers();
  }, []);

  const getProject = async () => {
    setLoading(true);
    const res = await request("project", "get");

    if (Array.isArray(res)) {
      setProject(res);
    } else if (Array.isArray(res?.data)) {
      setProject(res.data);
    } else {
      setProject([]);
    }
    setLoading(false);
  };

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
    setEditingProject(null);

    setOpen(true);
  };

  // Open Edit Modal
  const handleEdit = (record) => {
    setEditingProject(record);

    setOpen(true);
  };

  // Close Modal
  const handleCancel = () => {
    setOpen(false);
    setEditingProject(null);
    // form.resetFields();
  };

  // Create or Update Project
  const handleSubmit = async (values) => {
    setLoading(true);

    try {
      const id = editingProject?._id || editingProject?.id;

      const res = editingProject
        ? await request(`project/${id}`, "put", values)
        : await request("project", "post", values);

      if (res) {
        message.success(
          editingProject
            ? "Project updated successfully!"
            : "Project created successfully!",
        );

        handleCancel();
        getProject();
      } else {
        message.error("Unable to save project.");
      }
    } catch (err) {
      message.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Delete Project API
  const handleDelete = async (id) => {
    try {
      const res = await request(`project/${id}`, "delete");

      if (res) {
        message.success("Project deleted successfully!");
        getProject();
      } else {
        message.error("Unable to delete project.");
      }
    } catch (error) {
      message.error("Something went wrong while deleting.");
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = project.filter((item) =>
    item.project_name?.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <div>
      {/* Page Header */}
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

      <ManagerProjectTable
        projects={filteredProjects}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Create / Edit Modal */}
      <ManagerProjectModal
        open={open}
        loading={loading}
        editingProject={editingProject}
        users={users}
        onCancel={handleCancel}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default ManagerProjects;
