import RecentActivityTable from "../Components/Complaint";
import { Outlet } from "react-router-dom";
import StudentHeader from "../Components/StudentHeader";
import StudentSidebar from "../Components/StudentSidebar";
import StudentStatsCards from "../Components/StudentStats";

 function StudentDashboard() {
  return (
    <div className="flex min-h-screen w-full bg-white">
  <StudentSidebar/>

      <main className="flex-1">
       <StudentHeader/>
        {/* <StudentStatsCards/>
       <RecentActivityTable/> */}
       <Outlet/>
      
      </main>
    </div>
  );
}

export default StudentDashboard;