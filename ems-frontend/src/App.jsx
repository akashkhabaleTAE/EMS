import AddEmployeeComponent from "./components/AddEmployeeComponent";
import EmployeeDetails from "./components/EmployeeDetails";
import FooterComponent from "./components/FooterComponent";
import HeaderComponent from "./components/HeaderComponent";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import WelcomeComponent from "./components/WelcomeComponent";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* // http://localhost:3000/employees */}
          <Route path="/employees" element={<ListEmployeeComponent />}></Route>
          <Route
            path="/show-employee-details"
            element={<EmployeeDetails />}
          ></Route>
          {/* http://localhost:3000/add-employee */}
          <Route
            path="/add-employee"
            element={<AddEmployeeComponent />}
          ></Route>
          {/* http://localhost:3000/edit-employee/{id} */}
          <Route
            path="/edit-employee/:id"
            element={<AddEmployeeComponent />}
          ></Route>
          {/* // http://localhost:3000/ */}
          <Route path="/" element={<WelcomeComponent />}></Route>
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  );
};

export default App;
