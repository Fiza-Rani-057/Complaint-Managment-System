import React from 'react';

const StudentSidebar = () => {
  return (
    <aside className="w-64 h-screen bg-[#181A17] text-gray-300 flex flex-col justify-between px-4 py-6 select-none">
      {/* Top Section: Logo & Main Navigation */}
      <div>
        {/* Brand Logo (Yellow 'H' Icon) */}
        <div className="flex items-center justify-center mb-10 pt-2">
          <div className="flex items-center gap-1">
            {/* Left small vertical bar */}
            <span className="w-1.5 h-5 bg-[#E6FF2B] rounded-full"></span>
            {/* Main H shape */}
            <div className="flex items-center">
              <span className="w-2.5 h-9 bg-[#E6FF2B] rounded-sm"></span>
              <span className="w-3 h-2.5 bg-[#E6FF2B]"></span>
              <span className="w-2.5 h-9 bg-[#E6FF2B] rounded-sm"></span>
            </div>
            {/* Right small vertical bar */}
            <span className="w-1.5 h-5 bg-[#E6FF2B] rounded-full"></span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-2">
          {/* Active Item: Dashboard */}
          <a
            href="#dashboard"
            className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-[#2E331D] text-[#E6FF2B] font-medium text-sm transition-colors"
          >
            {/* 4-Square Grid Icon */}
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
            </svg>
            <span>Dashboard</span>
          </a>

          {/* Menu Item: My Complaints */}
          <a
            href="#my-complaints"
            className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white font-normal text-sm transition-colors"
          >
            {/* Document / List Icon */}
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
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>My Complaints</span>
          </a>

          {/* Menu Item: Submit Complaint */}
          <a
            href="#submit-complaint"
            className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white font-normal text-sm transition-colors"
          >
            {/* Edit / Compose Icon */}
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
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            <span>Submit Complaint</span>
          </a>
        </nav>
      </div>

      {/* Bottom Section: Profile & Logout */}
      <div className="space-y-2 pb-2">
        {/* User Profile */}
        <a
          href="#profile"
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white font-normal text-sm transition-colors"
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
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          <span>User Profile</span>
        </a>

        {/* Logout */}
        <a
          href="#logout"
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white font-normal text-sm transition-colors"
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