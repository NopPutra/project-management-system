import { Card, Progress, Typography } from "antd";

function MemberTaskOverview({
  totalTasks,
  todoTasks,
  inProgressTasks,
  completionRate,
  completedTasks,
}) {
  return (
    <Card title="My Task Overview">
      <div style={{ marginBottom: 20 }}>
        <Typography.Text type="secondary">Overall Completion</Typography.Text>

        <Progress percent={completionRate} status="active" />
      </div>

      <div style={{ marginBottom: 16 }}>
        <Typography.Text>To Do</Typography.Text>
        <Progress
          percent={totalTasks ? Math.round((todoTasks / totalTasks) * 100) : 0}
          strokeColor="#8c8c8c"
          format={() => todoTasks}
        />
      </div>

      <div style={{ marginBottom: 16 }}>
        <Typography.Text>In Progress</Typography.Text>
        <Progress
          percent={
            totalTasks ? Math.round((inProgressTasks / totalTasks) * 100) : 0
          }
          strokeColor="#722ed1"
          format={() => inProgressTasks}
        />
      </div>

      <div>
        <Typography.Text>Completed</Typography.Text>
        <Progress
          percent={
            totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0
          }
          strokeColor="#389e0d"
          format={() => completedTasks}
        />
      </div>
    </Card>
  );
}
export default MemberTaskOverview;
