
import { useEffect, useState } from "react";
import supabase from "../Pages/supabase";

const RecentActivityTable = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  async function fetchComplaints() {
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) {
      console.log(error.message);
    } else {
      setComplaints(data);
    }

    setLoading(false);
  }

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden">

      <div className="flex items-center justify-between px-6 py-5">
        <h2 className="text-gray-900 font-bold text-3xl">
          Recent Complaints
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8F9FA] border-y border-gray-100 text-xs font-medium text-gray-500">
              <th className="py-3.5 px-6">Complaint</th>
              <th className="py-3.5 px-6">FIA ID</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6">Date</th>
              <th className="py-3.5 px-6">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-sm">

            {loading ? (
              <tr>
                <td colSpan="5" className="py-6 text-center text-gray-500">
                  Loading complaints...
                </td>
              </tr>
            ) : complaints.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-6 text-center text-gray-500">
                  No complaints found.
                </td>
              </tr>
            ) : (
              complaints.map((item) => (
                <tr key={item.id}>
                  <td className="py-4 px-6 text-gray-900 font-medium">
                    {item.title}
                  </td>

                  <td className="py-4 px-6 text-gray-500">
                    {item.id.slice(0, 8)}
                  </td>

                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs">
                      {item.status}
                    </span>
                  </td>

                  <td className="py-4 px-6 text-gray-500">
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>

                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">

                      <button className="text-blue-600 hover:underline">
                        View
                      </button>

                      <button className="text-green-600 hover:underline">
                        Edit
                      </button>

                      <button className="text-red-600 hover:underline">
                        Delete
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentActivityTable;

