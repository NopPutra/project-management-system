import React, { useState } from "react";

import { Form, Input, Button, Typography, Divider, message } from "antd";

import {
  MailOutlined,
  LockOutlined,
  EyeTwoTone,
  EyeInvisibleOutlined,
} from "@ant-design/icons";

import { Link, useNavigate } from "react-router-dom";

import "./Login.css";
import { request } from "../../util/helper";
import { setAccessToken, setData } from "../../store/dataStore";

const { Title, Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Handle Login
  // Handle Login
  const handleLogin = async (item) => {
    try {
      setLoading(true);

      const param = {
        email: item.email,
        password: item.password,
      };

      const res = await request("login", "post", param);

      if (res && !res.error && res.access_token) {
        // Save access token
        localStorage.setItem("access_token", res.access_token);

        // Save logged-in user information
        localStorage.setItem("user", JSON.stringify(res.data));

        // Update global store
        setAccessToken(res.access_token);
        setData(res.data);

        message.success("Login successful!");

        // navigate("/manager-dashboard");

        if (res.data.role === "Project Manager") {
          navigate("/manager-dashboard");
        } else if (res.data.role === "Team Member") {
          navigate("/member-dashboard");
        }
      } else {
        message.error(res?.message || "Invalid email or password.");
      }
    } catch (err) {
      message.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-heading">
          <Title>Login</Title>
        </div>

        <Form
          layout="vertical"
          onFinish={handleLogin}
          autoComplete="off"
          requiredMark={false}
        >
          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              {
                required: true,
                message: "Please enter your email address.",
              },
              {
                type: "email",
                message: "Please enter a valid email address.",
              },
            ]}
          >
            <Input
              size="large"
              prefix={<MailOutlined />}
              placeholder="Enter your email"
            />
          </Form.Item>

          {/* Password */}
          <Form.Item
            label="Password"
            name="password"
            rules={[
              {
                required: true,
                message: "Please enter your password.",
              },
            ]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Enter your password"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>

          {/* Login Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              className="login-button"
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <Divider plain>OR</Divider>

        <div className="login-register">
          <Text type="secondary">Don't have an account?</Text>

          <Link to="/register">Create an account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
