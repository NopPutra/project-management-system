import { useEffect, useState } from "react";
import { request } from "../../../util/helper";

import MemberStatistics from "./components/MemberStatistics";
import MemberTaskOverview from "./components/MemberTaskOverview";
import MemberProjects from "./components/MemberProjects";
import MemberRecentTasks from "./components/MemberRecentTasks";

import { Row, Col, Typography, Spin, message } from "antd";

function MemberDashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    getDashboardData();
  }, []);

  const getDashboardData = async () => {
    setLoading(true);

    try {
      const [projectRes, taskRes] = await Promise.all([
        request("my-projects", "get"),
        request("my-tasks", "get"),
      ]);

      if (Array.isArray(projectRes?.data)) {
        setProjects(projectRes.data);
      } else {
        message.error("Unable to load projects.");
      }

      if (Array.isArray(taskRes?.data)) {
        setTasks(taskRes.data);
      } else {
        message.error("Unable to load tasks.");
      }
    } finally {
      setLoading(false);
    }
  };

  const totalTasks = tasks.length;

  const todoTasks = tasks.filter((task) => task.status === "To Do").length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const completionRate = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Typography.Title level={2} style={{ margin: 0, fontSize: 22 }}>
          Dashboard
        </Typography.Title>

        <Typography.Text type="secondary">
          Welcome back, {user.full_name || "Team Member"}! Here is your work
          overview.
        </Typography.Text>
      </div>

      <Spin spinning={loading}>
        {/* Statistics */}
        <MemberStatistics
          projects={projects.length}
          totalTasks={totalTasks}
          inProgressTasks={inProgressTasks}
          completedTasks={completedTasks}
        />

        {/* Task Overview */}
        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24} lg={10}>
            <MemberTaskOverview
              totalTasks={totalTasks}
              todoTasks={todoTasks}
              inProgressTasks={inProgressTasks}
              completionRate={completionRate}
              completedTasks={completedTasks}
            />
          </Col>

          <Col xs={24} lg={14}>
            <MemberProjects projects={projects} />
          </Col>
        </Row>

        {/* Recent Tasks */}
        <MemberRecentTasks tasks={tasks} />
      </Spin>
    </div>
  );
}

export default MemberDashboard;
