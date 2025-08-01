import { useState, useEffect } from 'react';
import { addEmployee, updateEmployee, fetchEmployees } from '../api/employeeService';
import { useNavigate, useParams } from 'react-router-dom';

export default function EmployeeForm() {
  const [emp, setEmp] = useState({ username: '', email: '' });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      // load single employee by filtering cached list
      fetchEmployees().then(list => {
        const found = list.find(e => e.id === +id);
        if (found) setEmp({ username: found.username, email: found.email });
      });
    }
  }, [id]);

  const onChange = e =>
    setEmp(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async e => {
    e.preventDefault();
    if (id) await updateEmployee(id, emp);
    else await addEmployee(emp);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-xl font-semibold mb-4">
        {id ? 'Edit' : 'Add'} Employee
      </h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Username</label>
          <input
            name="username"
            value={emp.username}
            onChange={onChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring"
            required
          />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={emp.email}
            onChange={onChange}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring"
            required
          />
        </div>
        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded border"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
          >
            {id ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
}
