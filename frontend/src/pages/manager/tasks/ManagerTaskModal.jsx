import { useEffect } from "react";

import { LoadingOutlined } from "@ant-design/icons";
import { Button, DatePicker, Form, Input, Modal, Select, Space } from "antd";

import dayjs from "dayjs";

function ManagerTaskModal({
  open,
  loading,
  editingTask,
  projects,
  users,
  onCancel,
  onSubmit,
}) {
  const [form] = Form.useForm();
  useEffect(() => {
    if (open) {
      if (editingTask) {
        form.setFieldsValue({
          ...editingTask,
          project:
            typeof editingTask.project === "object"
              ? editingTask.project._id
              : editingTask.project,
          assigned_to:
            typeof editingTask.assigned_to === "object"
              ? editingTask.assigned_to._id
              : editingTask.assigned_to,
          deadline: editingTask.deadline ? dayjs(editingTask.deadline) : null,
        });
      } else {
        form.resetFields();

        form.setFieldsValue({
          priority: "Medium",
          status: "To Do",
        });
      }
    }
  }, [open, editingTask, form]);
  return (
    // Create / Edit Modal
    <Modal
      title={editingTask ? "Edit Task" : "Create Task"}
      open={open}
      onCancel={onCancel}
      footer={null}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        <Form.Item
          label="Task Title"
          name="title"
          rules={[
            {
              required: true,
              message: "Please enter task title",
            },
          ]}
        >
          <Input placeholder="Enter task title" />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[
            {
              required: true,
              message: "Please enter description",
            },
          ]}
        >
          <Input.TextArea rows={3} placeholder="Enter task description" />
        </Form.Item>

        <Form.Item
          label="Project"
          name="project"
          rules={[
            {
              required: true,
              message: "Please select project",
            },
          ]}
        >
          <Select
            placeholder="Select project"
            showSearch
            optionFilterProp="label"
            options={projects.map((item) => ({
              value: item._id,
              label: item.project_name,
            }))}
          />
        </Form.Item>

        <Form.Item
          label="Assigned To"
          name="assigned_to"
          rules={[
            {
              required: true,
              message: "Please select team member",
            },
          ]}
        >
          <Select
            placeholder="Select team member"
            showSearch
            optionFilterProp="label"
            options={users
              .filter((user) => user.role !== "Project Manager")
              .map((user) => ({
                value: user._id,
                label: user.full_name,
              }))}
          />
        </Form.Item>

        <Form.Item label="Priority" name="priority">
          <Select
            options={[
              { value: "Low", label: "Low" },
              { value: "Medium", label: "Medium" },
              { value: "High", label: "High" },
            ]}
          />
        </Form.Item>

        <Form.Item label="Status" name="status">
          <Select
            options={[
              { value: "To Do", label: "To Do" },
              { value: "In Progress", label: "In Progress" },
              { value: "Completed", label: "Completed" },
            ]}
          />
        </Form.Item>

        <Form.Item
          label="Deadline"
          name="deadline"
          rules={[
            {
              required: true,
              message: "Please select deadline",
            },
          ]}
        >
          <DatePicker style={{ width: "100%" }} format="DD-MMM-YYYY" />
        </Form.Item>

        <Form.Item>
          <Space
            style={{
              width: "100%",
              justifyContent: "end",
            }}
          >
            <Button onClick={onCancel}>Cancel</Button>

            <Button type="primary" htmlType="submit" disabled={loading}>
              {loading ? (
                <LoadingOutlined spin />
              ) : editingTask ? (
                "Update"
              ) : (
                "Create"
              )}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default ManagerTaskModal;
