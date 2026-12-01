import { useState } from "react";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";

function App() {
  const [signUp, setSignUp] = useState(false);

  return (
    <>
      {signUp ? (
        <SignUp onSignin={() => setSignUp(false)} />
      ) : (
        <Login onSignUp={() => setSignUp(true)} />
      )}
    </>
  );
}

export default App;

// // import Sidebar from "./Components/adminSidebar";
// // import StatsCards from "./Components/adminStats";
// // import Header from "./Components/adminHeder";
// // import AdminDashboard from "./Pages/AdminDashbaord";
// // import ComplaintsTable from "./Components/AllComplaints";
// function App(){
//   return(
// //  <Sidebar/>
//   // <StatsCards/>
//   // <Header/>
//   // <ComplaintsTable/>
//   // <AdminDashboard/>
  
// //   )
   
// // }
// // export default App;