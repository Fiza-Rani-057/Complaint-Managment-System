
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/adminSidebar";
import Header from "../Components/adminHeder";

function AdminDashboard() {
  return (
    <div className="flex min-h-screen w-full bg-white">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header />
        <Outlet />
      </main>
    </div>
  );
}

export default AdminDashboard;



