import { Card, Table, Tag } from "antd";

function MemberRecentTasks({ tasks }) {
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

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  const taskColumns = [
    {
      title: "Task",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Project",
      dataIndex: "project",
      key: "project",
      render: (project) => project?.project_name || "-",
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      render: (priority) => {
        const colors = {
          Low: "green",
          Medium: "orange",
          High: "red",
        };

        return <Tag color={colors[priority] || "default"}>{priority}</Tag>;
      },
    },
    {
      title: "Deadline",
      dataIndex: "deadline",
      key: "deadline",
      render: (date) => formatDate(date),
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

        return <Tag color={colors[status] || "default"}>{status}</Tag>;
      },
    },
  ];

  return (
    // Recent Tasks
    <Card title="Recent Tasks" style={{ marginTop: 16 }}>
      <Table
        rowKey={(record) => record._id}
        dataSource={recentTasks}
        columns={taskColumns}
        pagination={false}
        scroll={{ x: 800 }}
        locale={{
          emptyText: "No assigned tasks yet.",
        }}
      />
    </Card>
  );
}

export default MemberRecentTasks;
