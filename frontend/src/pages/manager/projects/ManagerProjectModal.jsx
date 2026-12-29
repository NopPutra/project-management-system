import { Button, Form, Input, Modal, Select, Space } from "antd";
import { useEffect } from "react";

function ManagerProjectModal({
  open,
  loading,
  editingProject,
  users,
  onCancel,
  onSubmit,
}) {
  const [form] = Form.useForm();
  useEffect(() => {
    if (open) {
      if (editingProject) {
        form.setFieldsValue({
          ...editingProject,

          start_date: editingProject.start_date?.slice(0, 10),
          end_date: editingProject.end_date?.slice(0, 10),

          members: editingProject.members?.map((member) =>
            typeof member === "object" ? member._id : member,
          ),
        });
      } else {
        form.resetFields();

        form.setFieldsValue({
          status: "Planning",
          members: [],
        });
      }
    }
  }, [open, editingProject, form]);
  return (
    // Create / Edit Modal
    <Modal
      title={editingProject ? "Edit Project" : "Create Project"}
      open={open}
      onCancel={onCancel}
      footer={null}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        <Form.Item
          label="Project Name"
          name="project_name"
          rules={[
            {
              required: true,
              message: "Please enter project name",
            },
          ]}
        >
          <Input placeholder="Enter project name" />
        </Form.Item>

        <Form.Item label="Description" name="description">
          <Input.TextArea rows={3} placeholder="Enter project description" />
        </Form.Item>

        <Form.Item label="Start Date" name="start_date">
          <Input type="date" />
        </Form.Item>

        <Form.Item label="End Date" name="end_date">
          <Input type="date" />
        </Form.Item>

        <Form.Item label="Team Members" name="members">
          <Select
            mode="multiple"
            placeholder="Select team members"
            allowClear
            showSearch
            // optionFilterProp="label"
            options={users
              .filter((user) => user.role !== "Project Manager")
              .map((user) => ({
                value: user._id,
                label: user.full_name,
              }))}
          />
        </Form.Item>

        <Form.Item
          label="Status"
          name="status"
          initialValue="Planning"
          rules={[
            {
              required: true,
              message: "Please select project status",
            },
          ]}
        >
          <Select
            disabled={!editingProject}
            options={[
              { value: "Planning", label: "Planning" },
              { value: "In Progress", label: "In Progress" },
              { value: "Completed", label: "Completed" },
            ]}
          />
        </Form.Item>

        <Form.Item>
          <Space style={{ width: "100%", justifyContent: "end" }}>
            <Button onClick={onCancel}>Cancel</Button>

            <Button type="primary" htmlType="submit" loading={loading}>
              {editingProject ? "Update" : "Create"}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default ManagerProjectModal;
