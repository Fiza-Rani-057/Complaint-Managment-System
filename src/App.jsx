
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import AdminDashboard from "./Pages/Admin.Dashboard";
import StudentDashboard from "./Pages/StudentDashbord";
function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Login onSignUp={() => navigate("/Signup")} />
        }
      />
      <Route
        path="/signup"
        element={
          <SignUp onSignin={() => navigate("/")} />
        }
      />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/student" element={<StudentDashboard />} />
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


// import StudentSidebar from "./Components/StudentSidebar";
// import StudentHeader from "./Components/StudentHeader";
// import StudentStatsCards from "./Components/StudentStats";
// import RecentActivityTable from "./Components/Complaint";
// import StudentDashboard from "./Pages/StudentDashbord";
// import SubmitComplaintForm from "./Components/SubmitForm";
// import MyComplaintsTable from "./Components/MyComplaints";
 

//  function App(){
//   return(
//     <>
//     {/* <StudentSidebar/> */}
//     {/* <StudentHeader/> */}
//     {/* <StudentStatsCards/> */}
//     {/* <RecentActivityTable/> */}
//     <StudentDashboard/>
//     {/* <MyComplaintsTable/> */}
//     {/* <SubmitComplaintForm/> */}
//     </>
//   )
//  }
//  export default App;