import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Space, Table, Tag, Modal } from "antd";

function ManagerProjectTable({ projects, loading, onEdit, onDelete }) {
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

  // Delete Project
  const confirmDelete = (id) => {
    Modal.confirm({
      title: "Delete this project?",
      content: "Are you sure you want to delete this project?",
      okText: "Yes",
      cancelText: "No",
      okType: "danger",
      onOk: () => onDelete(id),
    });
  };

  // Table Columns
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
              borderRadius: "6px",
              fontWeight: 500,
            }}
          >
            {status || "Unknown"}
          </Tag>
        );
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <EditOutlined
            style={{ fontSize: 18, color: "#6825d9", cursor: "pointer" }}
            onClick={() => onEdit(record)}
          />

          <DeleteOutlined
            style={{ fontSize: 18, color: "#ff4d4f", cursor: "pointer" }}
            onClick={() => confirmDelete(record._id || record.id)}
          />
        </Space>
      ),
    },
  ];
  return (
    <Table
      rowKey={(record) => record._id || record.id}
      dataSource={projects}
      columns={columns}
      loading={loading}
    />
  );
}

export default ManagerProjectTable;
