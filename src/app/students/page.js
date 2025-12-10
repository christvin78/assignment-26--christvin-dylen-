"use client";

import { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, message } from "antd";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  // Fetch students
  const loadData = async () => {
    setLoading(true);
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Submit new student
  const handleSubmit = async () => {
    const values = await form.validateFields();

    const res = await fetch("/api/students", {
      method: "POST",
      body: JSON.stringify(values),
    });

    if (res.ok) {
      message.success("Student added successfully!");
      form.resetFields();
      setOpen(false);
      loadData();
    }
  };

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    { title: "City", dataIndex: "city" },
  ];

  return (
    <div style={{ padding: 40 }}>
      <h1>Students List</h1>

      <Button
        type="primary"
        style={{ marginBottom: 20 }}
        onClick={() => setOpen(true)}
      >
        Add Student
      </Button>

      <Table
        rowKey="id"
        loading={loading}
        dataSource={students}
        columns={columns}
        bordered
      />

      <Modal
        open={open}
        title="Add New Student"
        onCancel={() => setOpen(false)}
        onOk={handleSubmit}
      >
        <Form layout="vertical" form={form}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="city" label="City" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
