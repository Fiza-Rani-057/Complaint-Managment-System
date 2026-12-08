
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import AdminDashboard from "./Pages/Admin.Dashboard";
import StudentDashboard from "./Pages/StudentDashbord";

import MyComplaintsTable from "./Components/MyComplaints";
import SubmitComplaintForm from "./Components/SubmitForm";
import StudentStatsCards from "./Components/StudentStats";
import RecentActivityTable from "./Components/Complaint";

// Admin Components
import ComplaintsTable from "./Components/AllComplaints";
// import AdminUsers from "./Pages/AdminUsers";

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/"
        element={<Login onSignUp={() => navigate("/signup")} />}
      />

      <Route
        path="/signup"
        element={<SignUp onSignin={() => navigate("/")} />}
      />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/admin/complaints" element={<ComplaintsTable />} />
      {/* <Route path="/admin/users" element={<AdminUsers />} /> */}

      {/* Student Routes */}
      <Route path="/student" element={<StudentDashboard />}>
        <Route
          index
          element={
            <>
              <StudentStatsCards />
              <RecentActivityTable />
            </>
          }
        />

        <Route
          path="AllComplaints"
          element={<MyComplaintsTable />}
        />

        <Route
          path="SubmitForm"
          element={<SubmitComplaintForm />}
        />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
