import { useNavigate } from "react-router-dom";

const WelcomeComponent = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/employees");
  };

  return (
    <div className="welcome-container">
      <div className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4 text-white">
                Employee Management System
              </h1>
              <p className="lead fs-4 text-white-50 mb-5">
                Manage your employees effortlessly with our full-stack React +
                Spring Boot application. Add, update, delete, and view employee
                details with a beautiful UI.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <button
                  onClick={handleGetStarted}
                  className="btn btn-primary btn-lg px-5 py-3"
                >
                  Get Started
                </button>
                <button className="btn btn-outline-light btn-lg px-5 py-3">
                  Learn More
                </button>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="hero-image">
                <i className="fas fa-users display-1 text-white opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Features</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="feature-card p-4">
                <i
                  className="fas fa-plus-circle text-primary mb-3"
                  style={{ fontSize: "3rem" }}
                ></i>
                <h4>Add Employees</h4>
                <p>Quickly add new employees with form validation</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="feature-card p-4">
                <i
                  className="fas fa-edit text-success mb-3"
                  style={{ fontSize: "3rem" }}
                ></i>
                <h4>Edit & Update</h4>
                <p>Easy editing with pre-filled forms</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="feature-card p-4">
                <i
                  className="fas fa-trash text-danger mb-3"
                  style={{ fontSize: "3rem" }}
                ></i>
                <h4>Delete Records</h4>
                <p>Safe delete operations with confirmation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .welcome-container {
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }
        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        .feature-card {
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }
        .hero-image {
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @media (max-width: 768px) {
          .hero-section .container {
            text-align: center;
          }
          .hero-image {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default WelcomeComponent;
