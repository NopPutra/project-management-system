import { useEffect, useState } from "react";
import { request } from "../../../util/helper";

import ManagerUserTable from "./ManagerUserTable";
import ManagerUserModal from "./ManagerUserModal";

import { Button, Form, Input, Space, message } from "antd";

import { PlusOutlined, SearchOutlined } from "@ant-design/icons";

function ManagerUser() {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    getUsers();
  }, []);

  // Get all users
  const getUsers = async () => {
    setLoading(true);

    const res = await request("user", "get");

    if (res && Array.isArray(res.data)) {
      setUsers(res.data);
    } else if (Array.isArray(res)) {
      setUsers(res);
    } else {
      setUsers([]);
    }

    setLoading(false);
  };

  // Open Create Modal
  const handleCreate = () => {
    setEditingUser(null);
    setOpen(true);
  };

  // Open Edit Modal
  const handleEdit = (record) => {
    setEditingUser(record);

    setOpen(true);
  };

  // Close Modal
  const handleCancel = () => {
    setOpen(false);
    setEditingUser(null);
  };

  // Create / Update User
  const handleSubmit = async (values) => {
    setLoading(true);

    const data = {
      full_name: values.full_name,
      email: values.email,
      role: values.role,
    };

    // Only send password when creating or when a new password is entered
    if (!editingUser || values.password) {
      data.password = values.password;
    }

    let res;

    if (editingUser) {
      res = await request(`user/${editingUser._id}`, "put", data);
    } else {
      res = await request("user", "post", data);
    }

    setLoading(false);

    if (res && res.message) {
      message.success(res.message);
      handleCancel();
      getUsers();
    } else if (res) {
      message.success(
        editingUser ? "User updated successfully" : "User created successfully",
      );
      handleCancel();
      getUsers();
    } else {
      message.error("Operation failed");
    }
  };

  // Delete User
  const handleDelete = async (id) => {
    setLoading(true);

    try {
      const res = await request(`user/${id}`, "delete");

      if (res) {
        message.success("User deleted successfully!");
        await getUsers();
      } else {
        message.error("Unable to delete user.");
      }
    } catch (error) {
      message.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Search Users
  const filteredUsers = users.filter((user) =>
    `${user.full_name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(searchText.toLowerCase()),
  );

  return (
    <div>
      <Space
        style={{
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        {/* Search */}
        <Input
          placeholder="Search name, email or role..."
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

        {/* Add User Button */}
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreate}
          size="large"
          style={{
            background: "#6825d9",
            borderRadius: 8,
            fontWeight: 500,
            height: 40,
            boxShadow: "0 2px 6px rgba(104, 37, 217, 0.2)",
          }}
        >
          Add User
        </Button>
      </Space>

      {/* Users Table */}
      <ManagerUserTable
        users={filteredUsers}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Create / Update Modal */}
      <ManagerUserModal
        open={open}
        loading={loading}
        editingUser={editingUser}
        onCancel={handleCancel}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default ManagerUser;
