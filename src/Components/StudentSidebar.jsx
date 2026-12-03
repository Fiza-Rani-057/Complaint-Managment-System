import { NavLink } from "react-router-dom";
import supabase from "../Pages/supabase";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const StudentSidebar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // }, []);
  useEffect(() => {
    async function getUser() {
      const { data, error } = await supabase.auth.getUser();

      console.log("User:", data.user);
      console.log("Metadata:", data.user?.user_metadata);

      if (error) {
        console.log("Error:", error.message);
        return;
      }

      setUser(data.user);
    }

    getUser();
  }, []);
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log(error.message);
    } else {
      navigate("/");
    }
  }
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm transition-colors ${
      isActive
        ? "text-black border border-[#3E4514] bg-[#E6FF00] font-medium"
        : "text-[#D1D5DB] hover:bg-white/5 hover:text-white"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-[#090A0C] text-[#D1D5DB] flex flex-col justify-between p-5 shrink-0 border-r border-[#1F2229] select-none">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-2 py-2 mb-7">
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Core <span className="text-[#E6FF00]">Resolve</span>
          </h1>
        </div>

        <nav className="space-y-2">
          {/* Dashboard */}
          <NavLink to="/student" end className={linkStyle}>
            <svg
              className="w-5 h-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <rect x="3" y="3" width="8" height="8" rx="1.5" />
              <rect x="13" y="3" width="8" height="5" rx="1.5" />
              <rect x="13" y="10" width="8" height="11" rx="1.5" />
              <rect x="3" y="13" width="8" height="8" rx="1.5" />
            </svg>
            <span>Dashboard</span>
          </NavLink>

          {/* My Complaints */}
          <NavLink to="/student/AllComplaints" className={linkStyle}>
            <svg
              className="w-5 h-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
              />
            </svg>
            <span>My Complaints</span>
          </NavLink>

          {/* Submit Complaint */}
          <NavLink to="/student/SubmitForm" className={linkStyle}>
            <svg
              className="w-5 h-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14m-7-7h14"
              />
              <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
            <span>Submit Complaint</span>
          </NavLink>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="space-y-2 pt-4">
        {/* User Profile */}
        <a
          href="#profile"
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-[#D1D5DB] hover:bg-white/5 hover:text-white text-sm transition-colors"
        >
          <svg
            className="w-5 h-5 text-gray-400 shrink-0"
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
          <span>
            {user && (
              <div>
                <h3>{user?.user_metadata?.full_name || "Student"}</h3>
                   <p>{user?.email}</p>
              </div>
            )}
          </span>
        </a>

        {/* Logout */}
        <a
          href="#logout"
          onClick={handleLogout}
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-[#D1D5DB] hover:bg-white/5 hover:text-white text-sm transition-colors"
        >
          <svg
            className="w-5 h-5 text-gray-400 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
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
