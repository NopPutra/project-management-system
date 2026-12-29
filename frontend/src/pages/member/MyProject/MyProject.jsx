import { useEffect, useState } from "react";
import { request } from "../../../util/helper";

import { Typography } from "antd";

import MyProjectTable from "./MyProjectTable";

function MyProject() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getMyProjects();
  }, []);

  // Get projects assigned to logged-in Team Member
  const getMyProjects = async () => {
    setLoading(true);

    try {
      const res = await request("my-projects", "get");

      if (Array.isArray(res?.data)) {
        setProjects(res.data);
      } else {
        console.log("Invalid project response:", res);
        setProjects([]);
      }
    } catch (err) {
      console.log("Error Message:", err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Typography.Title
        level={2}
        style={{
          margin: "0 0 20px",
          fontSize: 22,
          fontWeight: 700,
        }}
      >
        My Projects
      </Typography.Title>

      <MyProjectTable projects={projects} loading={loading} />
    </div>
  );
}

export default MyProject;
