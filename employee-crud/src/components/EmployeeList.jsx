import { useEffect, useState } from 'react';
import { fetchEmployees, deleteEmployee } from '../api/employeeService';
import { Link } from 'react-router-dom';

export default function EmployeeList() {
  const [emps, setEmps] = useState([]);

  const load = () => fetchEmployees().then(setEmps);

  useEffect(() => { load(); }, []);

  const onDelete = id => {
    if (!confirm('Delete this employee?')) return;
    deleteEmployee(id).then(load);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Employees</h1>
        <Link
          to="/add"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Employee
        </Link>
      </div>
      <table className="w-full table-auto bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {emps.map(e => (
            <tr key={e.id} className="border-t">
              <td className="px-4 py-2">{e.id}</td>
              <td className="px-4 py-2">{e.username}</td>
              <td className="px-4 py-2">{e.email}</td>
              <td className="px-4 py-2 space-x-2">
                <Link
                  to={`/edit/${e.id}`}
                  className="text-green-600 hover:underline"
                >
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(e.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
