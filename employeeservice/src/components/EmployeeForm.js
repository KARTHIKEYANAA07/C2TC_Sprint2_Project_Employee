import React from "react";

function EmployeeForm({ form, setForm, handleSubmit, editMode }) {
  return (
    <div className="form-container">
      <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}/>
      <input type="text" placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}/>
      <input type="number" placeholder="Salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })}/>
      <input type="text" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}/>
      <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}/>
      <input type="text" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}/>
      <button onClick={handleSubmit} className={editMode ? "update-btn" : "add-btn"}>
        {editMode ? "Update Employee" : "Add Employee"}
      </button>
    </div>
  );
}

export default EmployeeForm;
