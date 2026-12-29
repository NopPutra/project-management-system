import { Card, Empty, Progress, Typography } from "antd";

const { Text } = Typography;

function ManagerTaskProgress({ dashboard }) {
  const completionRate =
    dashboard.total_tasks > 0
      ? Math.round((dashboard.completed_tasks / dashboard.total_tasks) * 100)
      : 0;
  return (
    <Card
      title="Task Completion Overview"
      style={{
        marginTop: 24,
        borderRadius: 12,
      }}
    >
      {dashboard.total_tasks === 0 ? (
        <Empty description="No tasks available yet" />
      ) : (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <Text type="secondary">Completed Tasks</Text>

            <Text strong>
              {dashboard.completed_tasks} / {dashboard.total_tasks}
            </Text>
          </div>

          <Progress
            percent={completionRate}
            status="active"
            strokeColor="#52C41A"
          />

          <Text type="secondary">
            {completionRate}% of your tasks have been completed.
          </Text>
        </>
      )}
    </Card>
  );
}

export default ManagerTaskProgress;
