import { useState } from "react";

import { Form, Input, Button, Typography, message } from "antd";

import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  EyeTwoTone,
  EyeInvisibleOutlined,
} from "@ant-design/icons";

import { Link, useNavigate } from "react-router-dom";

import { request } from "../../util/helper";

import "./Register.css";

const { Title, Text } = Typography;

const Register = () => {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Handle Register
  const handleRegister = async (values) => {
    setLoading(true);

    try {
      const res = await request("register", "post", {
        full_name: values.full_name,
        email: values.email,
        password: values.password,
      });

      if (res && res.message) {
        message.success("Registration successful!");

        // Redirect to Login page
        navigate("/login", { replace: true });
      } else {
        message.error(res?.message || "Registration failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-heading">
          <Title level={2}>Create an Account</Title>
        </div>

        <Form
          layout="vertical"
          onFinish={handleRegister}
          autoComplete="off"
          requiredMark={false}
        >
          {/* Full Name */}
          <Form.Item
            label="Full Name"
            name="full_name"
            rules={[
              {
                required: true,
                message: "Please enter your full name.",
              },
              {
                min: 2,
                message: "Name must be at least 2 characters.",
              },
            ]}
          >
            <Input
              size="large"
              prefix={<UserOutlined />}
              placeholder="Enter your full name"
            />
          </Form.Item>

          {/* Email */}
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
              {
                min: 8,
                message: "Password must be at least 8 characters.",
              },
            ]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Create a password"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>

          {/* Register Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={loading}
              className="register-button"
            >
              Create Account
            </Button>
          </Form.Item>
        </Form>

        {/* Login Link */}
        <div className="register-login">
          <Text type="secondary">Already have an account?</Text>
          <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
