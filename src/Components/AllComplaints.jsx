import React, { useEffect, useState } from "react";
import supabase from "../Pages/supabase";

function ComplaintsTable() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch Error:", error.message);
      setLoading(false);
      return;
    }

    // Fetch student names
    const userIds = [...new Set(data.map((item) => item.user_id))];

    let profiles = [];

    if (userIds.length > 0) {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name")
        .in("id", userIds);

      if (profileError) {
        console.error(profileError.message);
      } else {
        profiles = profileData || [];
      }
    }

    const updatedData = data.map((complaint) => ({
      ...complaint,
      studentName:
        profiles.find((p) => p.id === complaint.user_id)?.full_name ||
        "Unknown Student",
    }));

    setComplaints(updatedData);
    setLoading(false);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Update complaint status
  
const updateStatus = async (id, status) => {
  const { data, error } = await supabase
    .from("complaints")
    .update({ status: status })
    .eq("id", id)
    .select();

  if (error) {
    console.error("Status Update Error:", error);
    alert(error.message);
    return;
  }

  if (!data || data.length === 0) {
    alert("Status not update");
    return;
  }

  setComplaints((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, status: data[0].status } : item
    )
  );

  console.log("Updated Status:", data);
};


  // Delete complaint
  const deleteComplaint = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?",
    );

    if (!confirmDelete) return;

    const { error } = await supabase.from("complaints").delete().eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    setComplaints((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-md space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-[#111827] text-2xl">Manage Complaints</h2>

        <span className="text-sm font-semibold text-gray-600">
          Total: {complaints.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E5E7EB] text-[#6B7280] uppercase tracking-wider">
              <th className="py-3 px-3 font-bold text-black">Complaint</th>
              <th className="py-3 px-3 font-bold text-black">Manage</th>
              <th className="py-3 px-3 font-bold text-black">Status</th>
              <th className="py-3 px-3 font-bold text-black">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#F3F4F6] text-[#374151]">
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center py-8">
                  Loading complaints...
                </td>
              </tr>
            ) : complaints.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-8 text-gray-500">
                  No complaints found.
                </td>
              </tr>
            ) : (
              complaints.map((item) => (
                <tr key={item.id}>
                  <td className="py-4 px-3">
                    <p className="font-bold text-gray-900">{item.title}</p>
                    <p className="text-gray-500 mt-1">{item.category}</p>
                  </td>

                  <td className="py-4 px-3 space-y-1">
                    <p className="font-semibold">{item.studentName}</p>
                    <p className="text-gray-500">Priority: {item.priority}</p>
                  </td>

                  <td className="py-4 px-3">
                    <select
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                      className={`border rounded-full px-4 py-2 text-xs font-semibold outline-none cursor-pointer
      ${
        item.status === "Pending"
          ? "bg-[#E6FF00]/10 text-[#899900] border-[#E6FF00]/50"
          : item.status === "In Progress"
            ? "bg-[#38BDF8]/10 text-[#0284C7] border-[#38BDF8]/40"
            : "bg-[#22C55E]/10 text-[#16A34A] border-[#22C55E]/40"
      }`}
                    >
                      <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>

                  <td className="py-4 px-3">
                    <button
                      onClick={() => deleteComplaint(item.id)}
                      className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-2 rounded-lg font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ComplaintsTable;
