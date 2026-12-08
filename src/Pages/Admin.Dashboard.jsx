import Sidebar from "../Components/adminSidebar";
import  Header from  "../Components/adminHeder";
import StatsCards from "../Components/adminStats";
import ComplaintsTable from "../Components/AllComplaints";
function AdminDashboard() {
  return (
    <div className="flex min-h-screen w-full bg-white">
      <Sidebar />

      <main className="flex-1">
       <Header/>
       <StatsCards />
       <ComplaintsTable/>
      </main>
    </div>
  );
}
 
export default AdminDashboard;
