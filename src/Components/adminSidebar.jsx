function Sidebar() {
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
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#090A0C] hover:bg-[#16181D] hover:text-white transition-colors"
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
             bg-[#E6FF00] text-[#090A0C] font-medium border border-[#3E4514]"
          >
            <i
              className="fa-solid fa-clipboard-list text-xs w-4 text-center"
              aria-hidden="true"
            />
            <span>All Complaints</span>
          </a>

          <a
            href="#users"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#090A0C] hover:bg-[#16181D] hover:text-white transition-colors"
          >
            <i
              className="fa-solid fa-users text-xs w-4 text-center"
              aria-hidden="true"
            />
            <span>Users</span>
          </a>

          <a
            href="#settings"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#090A0C] hover:bg-[#16181D] hover:text-white transition-colors"
          >
            <i
              className="fa-solid fa-gear text-xs w-4 text-center"
              aria-hidden="true"
            />
            <span>Settings</span>
          </a>
        </nav>
      </div>

      <div className="space-y-1.5 text-sm border-t border-[#1F2229] pt-4">
        <a
          href="#profile"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#090A0C] hover:bg-[#16181D] hover:text-white transition-colors"
        >
          <i
            className="fa-solid fa-user text-xs w-4 text-center"
            aria-hidden="true"
          />
          <span>Admin Profile</span>
        </a>

        <a
          href="#logout"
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
