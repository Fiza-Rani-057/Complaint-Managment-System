import Sidebar from "../Components/adminSidebar";
import  Header from  "../Components/adminHeder";
function AdminDashboard() {
  return (
    <div className="flex min-h-screen w-full bg-white">
      <Sidebar />

      <main className="flex-1 ">
       <Header/>
      </main>
    </div>
  );
}

export default AdminDashboard;
