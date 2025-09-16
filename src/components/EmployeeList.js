import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Table, Container } from 'react-bootstrap';

function EmployeeList({ employees }) {
  const navigate = useNavigate();

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Employee List</h2>
        <Button variant="primary" onClick={() => navigate('/add')}>
          Add Employee
        </Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default EmployeeList;
