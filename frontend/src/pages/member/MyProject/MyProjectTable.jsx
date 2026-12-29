import { Space, Table, Tag } from "antd";

function MyProjectTable({ projects, loading }) {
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

  const columns = [
    {
      title: "Project Name",
      dataIndex: "project_name",
      key: "project_name",
    },
    {
      title: "Start Date",
      dataIndex: "start_date",
      key: "start_date",
      render: (date) => formatDate(date),
    },
    {
      title: "End Date",
      dataIndex: "end_date",
      key: "end_date",
      render: (date) => formatDate(date),
    },
    {
      title: "Project Manager",
      dataIndex: "manager",
      key: "manager",
      render: (manager) => manager?.full_name || "-",
    },
    {
      title: "Team Members",
      dataIndex: "members",
      key: "members",
      render: (members) => (
        <Space wrap>
          {members?.map((member) => (
            <span key={member._id}>{member.full_name}</span>
          ))}
        </Space>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const statusStyle = {
          Planning: {
            backgroundColor: "#E6F4FF",
            color: "#1677FF",
          },
          "In Progress": {
            backgroundColor: "#F9F0FF",
            color: "#722ED1",
          },
          Completed: {
            backgroundColor: "#F6FFED",
            color: "#389E0D",
          },
        };

        return (
          <Tag
            bordered={false}
            style={{
              ...statusStyle[status],
              padding: "4px 12px",
              borderRadius: 6,
              fontWeight: 500,
            }}
          >
            {status || "Unknown"}
          </Tag>
        );
      },
    },
  ];
  return (
    <Table
      rowKey={(record) => record._id}
      dataSource={projects}
      columns={columns}
      loading={loading}
      locale={{
        emptyText: "You are not assigned to any projects yet.",
      }}
    />
  );
}

export default MyProjectTable;
