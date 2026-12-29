import { Card, Col, Row, Statistic } from "antd";

import {
  FolderOutlined,
  UnorderedListOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
function MemberStatistics({
  projects,
  totalTasks,
  inProgressTasks,
  completedTasks,
}) {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="My Projects"
            value={projects}
            prefix={<FolderOutlined />}
            valueStyle={{ color: "#6825d9" }}
          />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Total Tasks"
            value={totalTasks}
            prefix={<UnorderedListOutlined />}
            valueStyle={{ color: "#1677ff" }}
          />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="In Progress"
            value={inProgressTasks}
            prefix={<ClockCircleOutlined />}
            valueStyle={{ color: "#722ed1" }}
          />
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={6}>
        <Card>
          <Statistic
            title="Completed"
            value={completedTasks}
            prefix={<CheckCircleOutlined />}
            valueStyle={{ color: "#389e0d" }}
          />
        </Card>
      </Col>
    </Row>
  );
}

export default MemberStatistics;
