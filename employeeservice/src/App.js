import React, { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    role: "",
    salary: "",
    phone: "",
    email: "",
    department: "",
  });

  const [editMode, setEditMode] = useState(false);

  const loadEmployees = async () => {
    const res = await API.get("/all");
    setEmployees(res.data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSubmit = async () => {
    if (editMode) {
      await API.put(`/update/${form.id}`, form);
      alert("Employee updated!");
    } else {
      await API.post("/add", form);
      alert("Employee added!");
    }

    setForm({
      id: "",
      name: "",
      role: "",
      salary: "",
      phone: "",
      email: "",
      department: "",
    });

    setEditMode(false);
    loadEmployees();
  };

  const handleEdit = (emp) => {
    setForm(emp);
    setEditMode(true);
  };

  const handleDelete = async (id) => {
    await API.delete(`/delete/${id}`);
    alert("Deleted!");
    loadEmployees();
  };

  return (
    <div className="App">
      <h1>Employee Management System</h1>

      <EmployeeForm
        form={form}
        setForm={setForm}
        handleSubmit={handleSubmit}
        editMode={editMode}
      />

      <EmployeeTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
