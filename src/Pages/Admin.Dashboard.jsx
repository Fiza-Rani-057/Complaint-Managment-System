
import Sidebar from "../Components/adminSidebar";
import Header from "../Components/adminHeder";
import ComplaintsTable from "../Components/AllComplaints";

function AdminComplaints() {
  return (
    <div className="flex min-h-screen w-full bg-white">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6">
        <Header />
        <ComplaintsTable />
      </main>
    </div>
  );
}

export default AdminComplaints;


