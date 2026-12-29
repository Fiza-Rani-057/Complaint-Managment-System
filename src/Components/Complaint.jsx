import { useEffect, useState } from "react";
import supabase from "../Pages/supabase";
const RecentActivityTable = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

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
        <h2 className="text-gray-900 font-bold text-3xl">Recent Complaints</h2>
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
                      <button
                        className="text-blue-600 hover:underline"
                        onClick={() => setSelectedComplaint(item)}
                      >
                      <i class="fa-solid fa-eye"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {/* View Complaint Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-gray-900">
                Complaint Details
              </h2>

              <button
                onClick={() => setSelectedComplaint(null)}
                className="text-gray-500 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Title</p>
                <p className="font-semibold text-gray-900">
                  {selectedComplaint.title}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="text-gray-900">{selectedComplaint.category}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Priority</p>
                <p className="text-gray-900">{selectedComplaint.priority}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="text-gray-900">{selectedComplaint.description}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="text-gray-900">{selectedComplaint.status}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="text-gray-900">
                  {new Date(selectedComplaint.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedComplaint(null)}
              className="w-full mt-6 bg-[#E6FF00] text-black font-semibold py-3 rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentActivityTable;
