import React, { useState } from "react";

import {
  HomeOutlined,
  ProjectOutlined,
  TeamOutlined,
  CheckSquareOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";

import {
  Layout,
  Menu,
  Avatar,
  Dropdown,
  Space,
  Typography,
  Input,
  Button,
  Badge,
} from "antd";

import { Outlet, useNavigate, useLocation } from "react-router-dom";

import "./MainLayoutManager.css";

const { Sider, Header, Content } = Layout;
const { Text } = Typography;

const user = JSON.parse(localStorage.getItem("user") || "{}");

const MainLayoutManager = () => {
  const [collapsed, setCollapsed] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Sidebar menu
  const menuItems = [
    {
      key: "/manager-dashboard",
      icon: <HomeOutlined />,
      label: "Dashboard",
    },
    {
      key: "/manager-project",
      icon: <ProjectOutlined />,
      label: "Projects",
    },
    {
      key: "/manager-task",
      icon: <CheckSquareOutlined />,
      label: "Tasks",
    },
    {
      key: "/manager-user",
      icon: <TeamOutlined />,
      label: "Team Members",
    },
  ];

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  // Profile dropdown
  const profileItems = [
    {
      key: "username",
      label: user.full_name || "My Account",
      icon: <UserOutlined />,
      disabled: false,
    },
    {
      type: "divider",
    },
    // {
    //   key: "profile",
    //   label: "My Profile",
    //   icon: <UserOutlined />,
    //   onClick: () => navigate("/manager-profile"),
    // },
    // {
    //   type: "divider",
    // },
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Layout className="manager-layout">
      {/* Sidebar */}
      <Sider
        width={260}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="light"
        className="manager-sider"
      >
        {/* Navigation */}
        <Menu
          mode="inline"
          theme="light"
          items={menuItems}
          selectedKeys={[location.pathname]}
          onClick={({ key }) => navigate(key)}
          className="manager-menu"
        />
      </Sider>

      {/* Main Layout */}
      <Layout className="manager-main">
        {/* Header */}
        <Header className="manager-header">
          {/* Left Header */}
          <Text strong className="header-title">
            Project Management System
          </Text>

          {/* Right Header */}
          <Space size={20} className="header-actions">
            {/* <Button
              type="primary"
              icon={<PlusOutlined />}
              className="new-project-btn"
              onClick={() => navigate("/manager-project")}
            >
              New Project
            </Button> */}

            {/* <Badge dot color="#7c3aed">
              <Button
                type="text"
                shape="circle"
                icon={<BellOutlined />}
                className="notification-btn"
              />
            </Badge> */}

            <Dropdown
              menu={{ items: profileItems }}
              placement="bottomRight"
              trigger={["click"]}
            >
              {/* <Avatar
                size={42}
                icon={<UserOutlined />}
                className="manager-avatar"
              /> */}
              <Space style={{ cursor: "pointer" }}>
                <Avatar size={36} style={{ backgroundColor: "#1677ff" }}>
                  {user.full_name?.charAt(0).toUpperCase()}
                </Avatar>

                {/* <Text strong>{user.full_name || "My Account"}</Text> */}
              </Space>
            </Dropdown>
          </Space>
        </Header>

        {/* Page Content */}
        <Content className="manager-content">
          <div className="manager-content-inner">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayoutManager;
