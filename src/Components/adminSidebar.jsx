import supabase from "../Pages/supabase";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
function Sidebar() {
  const [user, setUser] = useState("");
  const [fullName, setFullName] = useState("");
  const navigate = useNavigate("");

  useEffect(() => {
    async function getUser() {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        console.log(error.message);
        return;
      }
      setUser(data.user);
      const { data: profiles, error: profileError } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", data.user.id)
        .single();

      if (profileError) {
        console.log(profileError.message);
        return;
      }
      setFullName(profiles.full_name);
    }
    getUser();
  }, []);
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log(error);
    } else {
      navigate("/");
    }
  }
  return (
    <aside
      className="w-64 min-h-screen bg-[#090A0C] text-[#D1D5DB]
     flex flex-col justify-between p-5 shrink-0 border-r 
     border-[#1F2229]"
    >
      <div>
        <div className="flex items-center gap-2.5 px-2 py-2 mb-7">
          <h1 className="text-2xl font-extrabold tracking-tight">
            Core <span className="text-[#E6FF00]">Resolve</span>
          </h1>
        </div>
        <nav className="space-y-1.5 text-sm">
          <a
            href="#dashboard"
            className="flex items-center gap-3 px-3.5 py-2.5 
               border border-[#3E4514]  bg-[#E6FF00]
                rounded-lg bg-[#090A0C] hover:bg-[#16181D] text-black
                 hover:text-white transition-colors"
          >
            <i
              className="fa-solid fa-gauge text-xs w-4 text-center"
              aria-hidden="true"
            />
            <span>Dashboard</span>
          </a>

          <a
            href="#complaints"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg
            text-white font-medium "
          >
            <i
              className="fa-solid fa-clipboard-list text-xs w-4 text-center"
              aria-hidden="true"
            />
            <span>All Complaints</span>
          </a>

          <a
            href="#users"
            className="flex items-center text-white gap-3 px-3.5 py-2.5 rounded-lg bg-[#090A0C] hover:bg-[#16181D] hover:text-white transition-colors"
          >
            <i
              className="fa-solid fa-users text-xs w-4 text-center"
              aria-hidden="true"
            />
            <span>Users</span>
          </a>
        </nav>
      </div>

      <div className="space-y-1.5 text-sm border-t border-[#1F2229] pt-4">
        <div className="flex items-center gap-3 px-3.5 py-2.5">
          <i className="fa-solid fa-user text-xs w-4 text-center" />

          <div className="min-w-0">
            <h3 className="text-white font-medium truncate">
              {fullName || "Admin"}
            </h3>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>

        <a
          href="#logout"
          onClick={(e) => {
            e.preventDefault();
            handleLogout();
          }}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#090A0C] text-[#9CA3AF] hover:bg-[#16181D] hover:text-white transition-colors"
        >
          <i
            className="fa-solid fa-right-from-bracket text-xs w-4 text-center"
            aria-hidden="true"
          />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
