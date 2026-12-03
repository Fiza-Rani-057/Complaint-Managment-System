
import { useEffect, useState } from "react";
import supabase from "../Pages/supabase";

const StudentStatsCards = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) return;

    const { data, error } = await supabase
      .from("complaints")
      .select("status")
      .eq("user_id", userData.user.id);

    if (error) {
      console.log(error.message);
      return;
    }

    setStats({
      total: data.length,
      pending: data.filter((item) => item.status === "Pending").length,
      inProgress: data.filter((item) => item.status === "In Progress").length,
      resolved: data.filter((item) => item.status === "Resolved").length,
    });
  }

  return (
    <section className="w-full p-2">
      <h1 className="text-2xl text-gray-900 mb-6 text-4xl font-bold p-3">
        Welcome Back <span className="font-semibold"></span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {/* Total Complaints */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h6m-2 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Complaints</p>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
        </div>

        {/* Pending */}
        <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">Pending</p>
          <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
        </div>

        {/* In Progress */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">In Progress</p>
          <p className="text-3xl font-bold text-gray-900">{stats.inProgress}</p>
        </div>

        {/* Resolved */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <div className="w-12 h-12 rounded-xl bg-[#E6FF2B] flex items-center justify-center mb-5 text-gray-900">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-sm text-gray-600 mb-1">Resolved</p>
          <p className="text-3xl font-bold text-gray-900">{stats.resolved}</p>
        </div>

      </div>
    </section>
  );
};

export default StudentStatsCards;
