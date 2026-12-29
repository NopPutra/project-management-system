import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationOutlined,
  FolderOutlined,
  TeamOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { Card, Col, Row, Typography } from "antd";
const { Title, Text } = Typography;

function ManagerStatistics({ dashboard }) {
  // Dashboard cards
  const cards = [
    {
      title: "Total Projects",
      value: dashboard.total_projects,
      icon: <FolderOutlined />,
      color: "#1677FF",
      background: "#E6F4FF",
    },
    {
      title: "Total Staff",
      value: dashboard.total_staff,
      icon: <TeamOutlined />,
      color: "#08979C",
      background: "#E6FFFB",
    },
    {
      title: "Total Tasks",
      value: dashboard.total_tasks,
      icon: <UnorderedListOutlined />,
      color: "#722ED1",
      background: "#F9F0FF",
    },
    {
      title: "Pending Tasks",
      value: dashboard.pending_tasks,
      icon: <ClockCircleOutlined />,
      color: "#D48806",
      background: "#FFF7E6",
    },
    {
      title: "Completed Tasks",
      value: dashboard.completed_tasks,
      icon: <CheckCircleOutlined />,
      color: "#389E0D",
      background: "#F6FFED",
    },
    {
      title: "Overdue Tasks",
      value: dashboard.overdue_tasks,
      icon: <ExclamationOutlined />,
      color: "#CF1322",
      background: "#FFF1F0",
    },
  ];
  return (
    <Row gutter={[16, 16]}>
      {cards.map((item) => (
        <Col xs={24} sm={12} lg={8} key={item.title}>
          <Card
            bordered={false}
            hoverable
            style={{
              borderRadius: 12,
              height: "100%",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
            styles={{
              body: {
                padding: 22,
              },
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <Text type="secondary">{item.title}</Text>

                <Title
                  level={2}
                  style={{
                    margin: "10px 0 0",
                    fontWeight: 700,
                  }}
                >
                  {Number(item.value).toLocaleString()}
                </Title>
              </div>

              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  backgroundColor: item.background,
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 25,
                }}
              >
                {item.icon}
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default ManagerStatistics;
