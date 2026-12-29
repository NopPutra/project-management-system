import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Button, Space, Table, Tag, Modal } from "antd";

function ManagerUserTable({ users, loading, onEdit, onDelete }) {
  // Confirm Delete
  const confirmDelete = (id) => {
    Modal.confirm({
      title: "Delete this user?",
      content: "Are you sure you want to delete this user?",
      okText: "Yes",
      cancelText: "No",
      okType: "danger",
      onOk: () => onDelete(id),
    });
  };

  // Table Columns
  const columns = [
    {
      title: "No.",
      key: "index",
      width: 70,
      render: (_, __, index) => index + 1,
    },
    {
      title: "Full Name",
      dataIndex: "full_name",
      key: "full_name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role) => (
        <Tag color={role === "Project Manager" ? "blue" : "green"}>{role}</Tag>
      ),
    },
    {
      title: "Created Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => (date ? new Date(date).toLocaleDateString() : "-"),
    },
    {
      title: "Action",
      key: "action",
      width: 120,
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          />
          <DeleteOutlined
            style={{
              fontSize: 18,
              color: "#ff4d4f",
              cursor: "pointer",
            }}
            onClick={() => confirmDelete(record._id || record.id)}
          />
        </Space>
      ),
    },
  ];
  return (
    // Users Table
    <Table
      columns={columns}
      dataSource={users}
      rowKey={(record) => record._id}
      loading={loading}
    />
  );
}

export default ManagerUserTable;
