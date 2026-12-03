import { NavLink } from "react-router-dom";
const StudentSidebar = () => {
  return (
    <aside className="w-64 min-h-screen  bg-[#090A0C] text-[#D1D5DB] flex flex-col justify-between p-5 shrink-0 border-r border-[#1F2229] select-none">
      <div>
        <div className="flex items-center gap-2.5 px-2 py-2 mb-7">
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Core <span className="text-[#E6FF00]">Resolve</span>
          </h1>
        </div>

        <nav className="space-y-2">
          <NavLink
            to="/student"
            end
            className={({ isActive }) =>
              `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-colors ${
                isActive
                  ? "text-black border border-[#3E4514] bg-[#E6FF00] font-medium"
                  : "text-[#D1D5DB] hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {/* Apna existing Dashboard SVG yahan same rakho */}
            <span>Dashboard</span>
          </NavLink>

          {/* Menu Item: My Complaints */}
          <NavLink
            to="/MyComplaints"
            className={({ isActive }) =>
              `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-colors ${
                isActive
                  ? "text-black border border-[#3E4514] bg-[#E6FF00] font-medium"
                  : "text-[#D1D5DB] hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {/* Existing SVG */}
            <span>My Complaints</span>
          </NavLink>

          {/* Menu Item: Submit Complaint */}
          <NavLink
            to="/SubmitForm"
            className={({ isActive }) =>
              `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-colors ${
                isActive
                  ? "text-black border border-[#3E4514] bg-[#E6FF00] font-medium"
                  : "text-[#D1D5DB] hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {/* Existing SVG */}
            <span>Submit Complaint</span>
          </NavLink>
        </nav>
      </div>

      {/* Bottom Section: User Profile & Logout */}
      <div className="space-y-2 pt-4">
        {/* User Profile */}
        <a
          href="#profile"
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-[#D1D5DB] hover:bg-white/5 hover:text-white font-normal text-sm transition-colors"
        >
          <span className="w-6 h-6 rounded-full border border-gray-500 flex items-center justify-center shrink-0">
            <svg
              className="w-3.5 h-3.5 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </span>
          <span>User Profile</span>
        </a>

        {/* Logout */}
        <a
          href="#logout"
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-[#D1D5DB] hover:bg-white/5 hover:text-white font-normal text-sm transition-colors"
        >
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
};

export default StudentSidebar;
