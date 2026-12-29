import { useEffect, useState } from "react";
import { request } from "../../../util/helper";

import MyTaskTable from "./MyTaskTable";

import { Space, Typography, message, Card } from "antd";

function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    getMyTasks();
  }, []);

  // Get tasks assigned to logged-in Team Member
  const getMyTasks = async () => {
    setLoading(true);

    try {
      const res = await request("my-tasks", "get");

      console.log("My Tasks API Response:", res);

      if (Array.isArray(res?.data)) {
        setTasks(res.data);
      } else {
        setTasks([]);
        message.error("Unable to load tasks.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Update task status
  const updateTaskStatus = async (taskId, status) => {
    setUpdatingId(taskId);

    try {
      const res = await request(`my-tasks/${taskId}/status`, "put", {
        status,
      });

      if (res && res.data) {
        // Update status in frontend
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === taskId ? { ...task, status: res.data.status } : task,
          ),
        );

        message.success("Task status updated successfully.");
      } else {
        message.error("Unable to update task status.");
        getMyTasks();
      }
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div>
          <Typography.Title
            level={2}
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            My Tasks
          </Typography.Title>

          <Typography.Text type="secondary">
            View and update your assigned tasks.
          </Typography.Text>
        </div>

        <Space>
          <Typography.Text type="secondary">
            Total: {tasks.length} tasks
          </Typography.Text>
        </Space>
      </div>

      {/* Task Table */}
      <Card
        bordered={false}
        style={{
          borderRadius: 10,
        }}
      >
        <MyTaskTable
          tasks={tasks}
          loading={loading}
          updatingId={updatingId}
          onStatusChange={updateTaskStatus}
        />
      </Card>
    </div>
  );
}

export default MyTasks;
