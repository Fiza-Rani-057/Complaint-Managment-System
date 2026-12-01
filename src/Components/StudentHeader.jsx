import React from 'react';

const StudentHeader = () => {
  return (
    <header className="w-full h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-between">
      {/* Left Side: Search Input Bar */}
      <div className="relative w-80">
        {/* Search Icon */}
        <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
        </span>

        {/* Input Field */}
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-10 pr-9 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-xl placeholder-gray-400 focus:outline-none focus:border-gray-300"
        />

        {/* Right Chevron Down Icon */}
        <span className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </div>

      {/* Right Side: Action Icons & User Avatar */}
      <div className="flex items-center gap-5">
        {/* Calendar / Box Icon */}
        <button
          type="button"
          className="text-gray-500 hover:text-gray-800 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            viewBox="0 0 24 24"
          >
            <rect x="4" y="4" width="16" height="16" rx="2.5" />
            <path strokeLinecap="round" d="M4 9h16M9 4v2M15 4v2" />
          </svg>
        </button>

        {/* Notification Bell Icon */}
        <button
          type="button"
          className="text-gray-500 hover:text-gray-800 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </button>

        {/* User Avatar + Dropdown Chevron */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
            alt="Ayesha Khan"
            className="w-9 h-9 rounded-full object-cover border border-gray-200"
          />
          <svg
            className="w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </header>
  );
};

export default StudentHeader;