import React from 'react';

const StatsCards = () => {
  return (
    <section className="w-full">
      {/* Welcome Heading */}
      <h1 className="text-2xl text-gray-900 font-normal mb-6">
        Welcome back, <span className="font-semibold">Ayesha Khan!</span>
      </h1>

      {/* 4 Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Complaints */}
        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100/80">
          {/* Neon Lime Icon Box */}
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 8h10M7 12h6m-2 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
              />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Complaints</p>
          <p className="text-3xl font-bold text-gray-900">9</p>
        </div>

        {/* Card 2: Pending */}
        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100/80">
          {/* Neon Lime Icon Box */}
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">Pending</p>
          <p className="text-3xl font-bold text-gray-900">3</p>
        </div>

        {/* Card 3: In Progress */}
        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100/80">
          {/* Neon Lime Icon Box */}
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 7v5l3 2"
              />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">In Progress</p>
          <p className="text-3xl font-bold text-gray-900">4</p>
        </div>

        {/* Card 4: Resolved */}
        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100/80">
          {/* Neon Lime Icon Box */}
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">Resolved</p>
          <p className="text-3xl font-bold text-gray-900">2</p>
        </div>
      </div>
    </section>
  );
};

export default StatsCards;