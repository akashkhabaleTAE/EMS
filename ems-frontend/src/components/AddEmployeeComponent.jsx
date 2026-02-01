import { useEffect, useState } from "react";
import {
  addEmployee,
  getEmployeeDetails,
  updateEmployee,
} from "../services/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const AddEmployeeComponent = () => {
  // Initialize Input Fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const { id } = useParams();

  const [errors, seterrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const navigator = useNavigate();

  useEffect(() => {
    if (id) {
      getEmployeeDetails(id)
        .then((response) => {
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.email);
        })
        .catch((error) => console.error(error));
    }
  }, [id]);

  const validateForm = () => {
    let valid = true;
    const errorsCopy = { ...errors };

    // First Name validation
    if (!firstName.trim()) {
      errorsCopy.firstName = "First Name is required!";
      valid = false;
    } else if (firstName.length < 2 || firstName.length > 20) {
      errorsCopy.firstName = "First Name must be between 2 to 20 letters!";
      valid = false;
    } else {
      errorsCopy.firstName = "";
    }

    // Last Name validation
    if (!lastName.trim()) {
      errorsCopy.lastName = "Last Name is required!";
      valid = false;
    } else if (lastName.length < 2 || lastName.length > 20) {
      errorsCopy.lastName = "Last Name must be between 2 to 20 letters!";
      valid = false;
    } else {
      errorsCopy.lastName = "";
    }

    // Email validation
    if (!email.trim()) {
      errorsCopy.email = "Email is required!";
      valid = false;
    } else {
      errorsCopy.email = "";
    }

    seterrors(errorsCopy);
    return valid;
  };

  function pageTitle() {
    if (id) {
      return <h1 className="text-center mb-4">Update Employee</h1>;
    } else {
      return <h1 className="text-center mb-4">Add Employee</h1>;
    }
  }

  const saveOrUpdateEmployee = (e) => {
    if (validateForm()) {
      const employee = { firstName, lastName, email };
      console.log(employee);
      e.preventDefault();

      if (id) {
        updateEmployee(id, employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => {
            console.error(error);
          });
      } else {
        addEmployee(employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => console.error(error));
      }
    }
  };

  return (
    <div>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-body">
                {pageTitle()}
                <form>
                  <div className="form-group mb-3">
                    <label htmlFor="firstNameField" className="form-label">
                      First Name:
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={firstName}
                      id="firstNameField"
                      className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
                      placeholder="Enter first name"
                      onChange={(element) => setFirstName(element.target.value)}
                    />
                    {errors.firstName && (
                      <div className="invalid-feedback">{errors.firstName}</div>
                    )}
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="lastNameField" className="form-label">
                      Last Name:
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={lastName}
                      id="lastNameField"
                      className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
                      placeholder="Enter last name"
                      onChange={(element) => setLastName(element.target.value)}
                    />
                    {errors.lastName && (
                      <div className="invalid-feedback">{errors.lastName}</div>
                    )}
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="emailField" className="form-label">
                      Email id:
                    </label>
                    <input
                      type="text"
                      name="email"
                      value={email}
                      id="emailField"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      placeholder="Enter email id"
                      onChange={(element) => setEmail(element.target.value)}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn btn-primary w-50"
                      onClick={saveOrUpdateEmployee}
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmployeeComponent;
