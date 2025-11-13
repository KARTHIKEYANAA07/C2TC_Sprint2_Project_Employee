import React from "react";

function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Role</th><th>Salary</th>
          <th>Phone</th><th>Email</th><th>Department</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.name}</td>
            <td>{emp.role}</td>
            <td>{emp.salary}</td>
            <td>{emp.phone}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>
            <td>
              <button className="edit-btn" onClick={() => onEdit(emp)}>Edit</button>
              <button className="delete-btn" onClick={() => onDelete(emp.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;
