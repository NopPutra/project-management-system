import { Select, Table, Tag, Typography } from "antd";

function MyTaskTable({ tasks, loading, updatingId, onStatusChange }) {
  // Format date
  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
      .replace(/ /g, "-");
  };

  // Priority colors
  const priorityStyle = {
    Low: {
      backgroundColor: "#F6FFED",
      color: "#389E0D",
    },
    Medium: {
      backgroundColor: "#FFF7E6",
      color: "#D48806",
    },
    High: {
      backgroundColor: "#FFF1F0",
      color: "#CF1322",
    },
  };

  // Status colors
  const statusStyle = {
    "To Do": {
      backgroundColor: "#F5F5F5",
      color: "#595959",
    },
    "In Progress": {
      backgroundColor: "#E6F4FF",
      color: "#1677FF",
    },
    Completed: {
      backgroundColor: "#F6FFED",
      color: "#389E0D",
    },
  };

  // Table columns
  const columns = [
    {
      title: "Task Title",
      dataIndex: "title",
      key: "title",
      width: 200,
      render: (title) => <Typography.Text strong>{title}</Typography.Text>,
    },
    {
      title: "Project",
      dataIndex: "project",
      key: "project",
      width: 160,
      render: (project) => project?.project_name || "-",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: 250,
      render: (description) => (
        <Typography.Text
          ellipsis={{ tooltip: description }}
          style={{ maxWidth: 230 }}
        >
          {description || "-"}
        </Typography.Text>
      ),
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      width: 110,
      render: (priority) => (
        <Tag
          bordered={false}
          style={{
            ...(priorityStyle[priority] || {
              backgroundColor: "#F5F5F5",
              color: "#595959",
            }),
            padding: "4px 12px",
            borderRadius: 6,
            fontWeight: 500,
          }}
        >
          {priority || "Unknown"}
        </Tag>
      ),
    },
    {
      title: "Deadline",
      dataIndex: "deadline",
      key: "deadline",
      width: 130,
      render: (date) => formatDate(date),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 140,
      render: (status) => (
        <Tag
          bordered={false}
          style={{
            ...(statusStyle[status] || {
              backgroundColor: "#F5F5F5",
              color: "#595959",
            }),
            padding: "4px 12px",
            borderRadius: 6,
            fontWeight: 500,
          }}
        >
          {status || "Unknown"}
        </Tag>
      ),
    },
    {
      title: "Update Status",
      key: "action",
      width: 160,
      render: (_, record) => (
        <Select
          value={record.status}
          style={{ width: 135 }}
          loading={updatingId === record._id}
          disabled={updatingId !== null}
          onChange={(value) => onStatusChange(record._id, value)}
          options={[
            { label: "To Do", value: "To Do" },
            { label: "In Progress", value: "In Progress" },
            { label: "Completed", value: "Completed" },
          ]}
        />
      ),
    },
  ];
  return (
    <Table
      rowKey={(record) => record._id}
      dataSource={tasks}
      columns={columns}
      loading={loading}
      scroll={{ x: 1100 }}
      locale={{
        emptyText: "You don't have any assigned tasks yet.",
      }}
    />
  );
}

export default MyTaskTable;
