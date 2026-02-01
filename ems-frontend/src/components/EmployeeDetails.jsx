import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployeeDetails } from "../services/EmployeeService";

const EmployeeDetails = () => {
  const [employee, setEmployee] = useState(null);
  const [employeeId, setEmployeeId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchEmployee = async () => {
    if (!employeeId.trim()) {
      setError("Please enter a valid Employee ID");
      setEmployee(null);
      return;
    }

    if (isNaN(employeeId) || employeeId <= 0) {
      setError("Employee ID must be a positive number");
      setEmployee(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await getEmployeeDetails(employeeId);
      setEmployee(response.data);
    } catch (error) {
      console.error("Error fetching employee:", error);
      setError(`Employee with ID ${employeeId} not found`);
      setEmployee(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      fetchEmployee();
    }
  };

  const clearSearch = () => {
    setEmployeeId("");
    setEmployee(null);
    setError("");
  };

  const goBack = () => {
    navigate("/employees");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white text-center py-4">
              <h1 className="h3 mb-0">
                <i className="fas fa-user me-2"></i>
                Employee Details
              </h1>
              <p className="mb-0 opacity-75">Search for employee information</p>
            </div>

            <div className="card-body p-4">
              {/* Search Form */}
              <div className="row mb-4">
                <div className="col-md-8 mx-auto">
                  <div className="input-group input-group-lg">
                    <span className="input-group-text bg-light">
                      <i className="fas fa-id-badge text-primary"></i>
                    </span>
                    <input
                      type="number"
                      className={`form-control ${error ? "is-invalid" : ""}`}
                      placeholder="Enter Employee ID (e.g., 1, 2, 3...)"
                      value={employeeId}
                      onChange={(e) => {
                        setEmployeeId(e.target.value);
                        if (error) setError("");
                      }}
                      onKeyPress={handleKeyPress}
                    />
                    <button
                      className="btn btn-primary px-4"
                      onClick={fetchEmployee}
                      disabled={loading || !employeeId.trim()}
                    >
                      {loading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                          ></span>
                          Searching...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-search me-2"></i>
                          Search
                        </>
                      )}
                    </button>
                    {(employeeId || employee) && (
                      <button
                        className="btn btn-outline-secondary px-4"
                        onClick={clearSearch}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    )}
                  </div>

                  {error && (
                    <div className="alert alert-danger mt-3">
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      {error}
                    </div>
                  )}
                </div>
              </div>

              {/* Back Button */}
              <div className="text-center mb-4">
                <button
                  className="btn btn-outline-primary px-4"
                  onClick={goBack}
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Back to Employees
                </button>
              </div>

              {/* Employee Details Card */}
              {employee && (
                <div className="row">
                  <div className="col-12">
                    <div className="card border-primary shadow-sm h-100">
                      <div className="card-body p-4">
                        <div className="row text-center text-md-start">
                          <div className="col-md-2">
                            <div className="avatar-placeholder rounded-circle bg-primary bg-opacity-25 p-4 mx-auto mx-md-0 mb-3 mb-md-0">
                              <i className="fas fa-user-graduate fa-3x text-primary"></i>
                            </div>
                          </div>
                          <div className="col-md-10">
                            <div className="row g-3">
                              <div className="col-md-3">
                                <label className="fw-bold text-muted">
                                  ID:
                                </label>
                                <h4 className="text-primary mb-0">
                                  {employee.id}
                                </h4>
                              </div>
                              <div className="col-md-4">
                                <label className="fw-bold text-muted">
                                  First Name:
                                </label>
                                <h5 className="mb-0">{employee.firstName}</h5>
                              </div>
                              <div className="col-md-5">
                                <label className="fw-bold text-muted">
                                  Last Name:
                                </label>
                                <h5 className="mb-0">{employee.lastName}</h5>
                              </div>
                            </div>
                            <hr />
                            <div className="row g-3">
                              <div className="col-12">
                                <label className="fw-bold text-muted">
                                  Email:
                                </label>
                                <h6 className="text-dark mb-0">
                                  <i className="fas fa-envelope me-2 text-info"></i>
                                  {employee.email}
                                </h6>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-top">
                          <small className="text-muted">
                            Employee record retrieved successfully
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {!employee && !loading && !error && (
                <div className="text-center py-5">
                  <i className="fas fa-search fa-5x text-muted mb-4 opacity-50"></i>
                  <h4 className="text-muted">No employee selected</h4>
                  <p className="text-muted">
                    Enter an Employee ID above and click Search to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
