import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import initialData from './data/employee.json';

function App() {
  const [employees, setEmployees] = useState(() => {
    try {
      const stored = localStorage.getItem('employees');
      return stored ? JSON.parse(stored) : initialData;
    } catch {
      return initialData;
    }
  });

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    const maxId = employees.length ? Math.max(...employees.map(e => e.id)) : 0;
    setEmployees([...employees, { id: maxId + 1, ...employee }]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<EmployeeList employees={employees} />} />
        <Route path="/add" element={<EmployeeForm addEmployee={addEmployee} />} />
      </Routes>
    </Router>
  );
}

export default App;

