import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Layouts
import MainLayoutAuth from "./components/layout/MainLayoutAuth";
import MainLayoutManager from "./components/layout/MainLayoutManager";
import MainLayoutMember from "./components/layout/MainLayoutMember";

// Authentication Pages
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";

// Manager Pages
import ManagerDashboard from "./pages/manager/dashboard/ManagerDashboard";
import ManagerProjects from "./pages/manager/projects/ManagerProjects";
import ManagerUser from "./pages/manager/team/ManagerUsers";
import ManagerTask from "./pages/manager/tasks/ManagerTasks";

// Member Pages
import MemberDashboard from "./pages/member/dashboard/MemberDashboard";
import MyProject from "./pages/member/MyProject/MyProject";
import MyTask from "./pages/member/MyTask/MyTask";

// Protected Route
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Layout */}
        <Route element={<MainLayoutAuth />}>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Manager Routes */}
        <Route element={<ProtectedRoute allowedRoles={["Project Manager"]} />}>
          <Route element={<MainLayoutManager />}>
            <Route path="/manager-dashboard" element={<ManagerDashboard />} />
            <Route path="/manager-project" element={<ManagerProjects />} />
            <Route path="/manager-user" element={<ManagerUser />} />
            <Route path="/manager-task" element={<ManagerTask />} />
          </Route>
        </Route>

        {/* Team Member Routes */}
        <Route element={<ProtectedRoute allowedRoles={["Team Member"]} />}>
          <Route element={<MainLayoutMember />}>
            <Route path="/member-dashboard" element={<MemberDashboard />} />
            <Route path="/member-project" element={<MyProject />} />
            <Route path="/member-task" element={<MyTask />} />
          </Route>
        </Route>
        {/* Default Route */}
        <Route
          path="*"
          element={<Navigate to="/manager-dashboard" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
