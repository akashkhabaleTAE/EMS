import { useEffect, useState } from "react";
import { deleteEmployeeById, listEmployees } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
  const [employees, setemployees] = useState([]);

  const navigator = useNavigate();

  function getAllEmployees() {
    listEmployees()
      .then((response) => {
        setemployees(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  const updateEmployeeById = (id) => {
    navigator(`/edit-employee/${id}`);
  };

  useEffect(() => {
    getAllEmployees();
  }, []);

  const addNewEmployee = () => {
    navigator(`/add-employee`);
  };

  const showEmployeeDetails = () => {
    navigator(`/show-employee-details`);
  };

  const removeEmployee = (id) => {
    deleteEmployeeById(id)
      .then((response) => {
        console.log(response.data);
        getAllEmployees();
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="container">
      <h2 className="text-center">List of Employees</h2>
      <button
        onClick={addNewEmployee}
        className="btn btn-primary mb-2"
        type="button"
      >
        Add Employee
      </button>
      <button
        onClick={showEmployeeDetails}
        className="btn btn-secondary mb-2 ms-2"
        type="button"
      >
        Show Details of Employee
      </button>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>Employee First Name</th>
            <th>Employee Last Name</th>
            <th>Employee Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-primary me-2"
                  onClick={() => updateEmployeeById(employee.id)}
                >
                  Update
                </button>
                <button
                  onClick={() => removeEmployee(employee.id)}
                  className="btn btn-danger"
                  type="button"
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
};

export default ListEmployeeComponent;
