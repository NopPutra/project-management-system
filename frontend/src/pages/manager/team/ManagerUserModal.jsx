import { LoadingOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Select } from "antd";
import { useEffect } from "react";

function ManagerUserModal({ open, loading, editingUser, onCancel, onSubmit }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      if (editingUser) {
        form.setFieldsValue({
          full_name: editingUser.full_name,
          email: editingUser.email,
          role: editingUser.role,
          password: "",
        });
      } else {
        form.resetFields();
        form.setFieldsValue({
          role: "Team Member",
        });
      }
    }
  }, [open, editingUser, form]);
  return (
    // Create / Update Modal
    <Modal
      title={editingUser ? "Update User" : "Create User"}
      open={open}
      onCancel={onCancel}
      footer={null}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        <Form.Item
          label="Full Name"
          name="full_name"
          rules={[
            {
              required: true,
              message: "Please enter full name",
            },
          ]}
        >
          <Input placeholder="Enter full name" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            {
              required: true,
              message: "Please enter email",
            },
            {
              type: "email",
              message: "Please enter a valid email",
            },
          ]}
        >
          <Input placeholder="Enter email" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            {
              required: !editingUser,
              message: "Please enter password",
            },
            {
              min: 6,
              message: "Password must be at least 6 characters",
            },
          ]}
        >
          <Input.Password
            placeholder={
              editingUser ? "Enter new password (optional)" : "Enter password"
            }
          />
        </Form.Item>

        <Form.Item
          label="Role"
          name="role"
          rules={[
            {
              required: true,
              message: "Please select role",
            },
          ]}
        >
          <Select
            placeholder="Select role"
            options={[
              {
                value: "Project Manager",
                label: "Project Manager",
              },
              {
                value: "Team Member",
                label: "Team Member",
              },
            ]}
          />
        </Form.Item>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 8,
          }}
        >
          <Button onClick={onCancel}>Cancel</Button>

          <Button type="primary" htmlType="submit" disabled={loading}>
            {loading ? (
              <LoadingOutlined spin />
            ) : editingUser ? (
              "Update"
            ) : (
              "Create"
            )}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default ManagerUserModal;
