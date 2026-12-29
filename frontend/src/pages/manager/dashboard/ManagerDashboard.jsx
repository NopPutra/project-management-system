import { useEffect, useState } from "react";
import { Typography, Spin, Button, message } from "antd";

import { ReloadOutlined } from "@ant-design/icons";

import { request } from "../../../util/helper";
import ManagerStatistics from "./ManagerStatistics";
import ManagerTaskProgress from "./ManagerTaskProgress";

const { Title, Text } = Typography;

function ManagerDashboard() {
  const [dashboard, setDashboard] = useState({
    total_projects: 0,
    total_staff: 0,
    total_tasks: 0,
    pending_tasks: 0,
    completed_tasks: 0,
    overdue_tasks: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    getDashboard();
  }, []);

  // Get dashboard statistics from backend
  const getDashboard = async () => {
    setRefreshing(true);

    try {
      const res = await request("manager", "get");

      console.log("Dashboard response:", res);

      if (res && typeof res.total_projects === "number") {
        setDashboard({
          total_projects: res.total_projects ?? 0,
          total_staff: res.total_staff ?? 0,
          total_tasks: res.total_tasks ?? 0,
          pending_tasks: res.pending_tasks ?? 0,
          completed_tasks: res.completed_tasks ?? 0,
          overdue_tasks: res.overdue_tasks ?? 0,
        });
      } else {
        message.error("Unable to load dashboard information.");
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
      message.error("Something went wrong while loading dashboard.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 300,
        }}
      >
        <Spin size="large" tip="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      {/* Dashboard Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>
            Manager Dashboard
          </Title>

          <Text type="secondary">
            Overview of your projects, team members, and tasks.
          </Text>
        </div>

        <Button
          icon={<ReloadOutlined />}
          loading={refreshing}
          onClick={getDashboard}
        >
          Refresh
        </Button>
      </div>

      {/* Statistics Cards */}
      <ManagerStatistics dashboard={dashboard} />

      {/* Task Progress */}
      <ManagerTaskProgress dashboard={dashboard} />
    </div>
  );
}

export default ManagerDashboard;
