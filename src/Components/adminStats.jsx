import React, { useEffect, useState } from "react";
import supabase from "../Pages/supabase";
function StatsCards() {

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
const fetchStats = async () => {
  const { data, error } = await supabase
    .from("complaints")
    .select("status");

  console.log("Stats Data:", data);
  console.log("Stats Error:", error);


  if (error) {
    console.log("Error:", error.message);
    return;
  }

  setStats({
    total: data.length,
    pending: data.filter(
      (item) => item.status?.trim().toLowerCase() === "pending"
    ).length,
    inProgress: data.filter(
      (item) => item.status?.trim().toLowerCase() === "in progress"
    ).length,
    resolved: data.filter(
      (item) => item.status?.trim().toLowerCase() === "resolved"
    ).length,
  });
};

  useEffect(() => {
    fetchStats();

    const channel = supabase
      .channel("admin-complaints-stats")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "complaints",
        },
        () => {
          fetchStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
  
    <section className="space-y-4 p-2">
      <h1 className="text-2xl font-bold text-[#111827] tracking-tight p-2">
        Welcome Admin
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {/* Total */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col items-start gap-3 shadow-md">
          <div className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00] flex items-center justify-center">
            <i className="fa-solid fa-folder-open text-base" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Total</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">
              {stats.total}
            </p>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col items-start gap-3 shadow-md">
          <div className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00] flex items-center justify-center">
            <i className="fa-regular fa-clock text-base" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Pending</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">
              {stats.pending}
            </p>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col items-start gap-3 shadow-md">
          <div className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00] flex items-center justify-center">
            <i className="fa-solid fa-bolt text-base" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">In Progress</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">
              {stats.inProgress}
            </p>
          </div>
        </div>

        {/* Resolved */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col items-start gap-3 shadow-md">
          <div className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00] flex items-center justify-center">
            <i className="fa-solid fa-circle-check text-base" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Resolved</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">
              {stats.resolved}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default StatsCards;
