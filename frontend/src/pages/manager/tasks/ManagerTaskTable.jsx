import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Modal, Space, Table, Tag } from "antd";
import dayjs from "dayjs";

function ManagerTaskTable({ tasks, loading, onEdit, onDelete }) {
  const confirmDelete = (id) => {
    Modal.confirm({
      title: "Delete this task?",
      content: "Are you sure you want to delete this task?",
      okText: "Yes",
      cancelText: "No",
      okType: "danger",
      onOk: () => onDelete(id),
    });
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return dayjs(date).isValid() ? dayjs(date).format("DD-MMM-YYYY") : "-";
  };

  const columns = [
    {
      title: "Task Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Project",
      dataIndex: "project",
      key: "project",
      render: (project) =>
        typeof project === "object" ? project?.project_name || "-" : "-",
    },
    {
      title: "Assigned To",
      dataIndex: "assigned_to",
      key: "assigned_to",
      render: (user) =>
        typeof user === "object" ? user?.full_name || "-" : "-",
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      render: (priority) => {
        const colors = {
          Low: "green",
          Medium: "blue",
          High: "red",
        };

        return (
          <Tag color={colors[priority] || "default"}>
            {priority || "Medium"}
          </Tag>
        );
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const colors = {
          "To Do": "default",
          "In Progress": "processing",
          Completed: "success",
        };

        return (
          <Tag color={colors[status] || "default"}>{status || "To Do"}</Tag>
        );
      },
    },
    {
      title: "Deadline",
      dataIndex: "deadline",
      key: "deadline",
      render: (date) => formatDate(date),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <EditOutlined
            style={{
              fontSize: 18,
              color: "#6825d9",
              cursor: "pointer",
            }}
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
    // Task Table
    <Table
      rowKey={(record) => record._id || record.id}
      dataSource={tasks}
      columns={columns}
      loading={loading}
    />
  );
}

export default ManagerTaskTable;
