import axios from 'axios';

const BASE = 'http://localhost:8080/api/v1';

export const fetchEmployees = () =>
  axios.get(`${BASE}/allEmployees`).then(res => res.data);

export const addEmployee = (emp) =>
  axios.post(`${BASE}/addEmployee`, emp).then(res => res.data); // ✅ corrected

export const updateEmployee = (id, emp) =>
  axios.put(`${BASE}/editEmployee/${id}`, emp).then(res => res.data);

export const deleteEmployee = (id) =>
  axios.delete(`${BASE}/employee/${id}`); // ✅ corrected
