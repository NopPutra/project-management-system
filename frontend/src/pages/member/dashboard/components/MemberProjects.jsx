import { Card, Tag, Typography } from "antd";

function MemberProjects({ projects }) {
  return (
    <Card title="My Projects">
      {projects.length === 0 ? (
        <Typography.Text type="secondary">
          No assigned projects yet.
        </Typography.Text>
      ) : (
        projects.map((project) => (
          <div
            key={project._id}
            style={{
              marginBottom: 16,
              paddingBottom: 12,
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            <Typography.Text strong>{project.project_name}</Typography.Text>

            <div style={{ marginTop: 6 }}>
              <Tag
                color={
                  project.status === "Completed"
                    ? "success"
                    : project.status === "In Progress"
                      ? "processing"
                      : "blue"
                }
              >
                {project.status}
              </Tag>
            </div>
          </div>
        ))
      )}
    </Card>
  );
}

export default MemberProjects;
