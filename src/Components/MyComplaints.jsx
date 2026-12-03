
import { useEffect, useState } from "react";
import supabase from "../Pages/supabase";

const MyComplaintsTable = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  async function fetchComplaints() {
    setLoading(true);

    const { data: userData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !userData?.user) {
      console.log("User error:", authError);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.log("Fetch error:", error.message);
    } else {
      setComplaints(data || []);
    }

    setLoading(false);
  }

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden">

      <div className="flex items-center justify-between px-6 py-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            My Complaints
          </h2>

          <p className="text-sm text-gray-500 mt-0.5">
            All complaints submitted by your account
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">

          <thead>
            <tr className="bg-[#F8F9FA] border-y border-gray-100 text-xs font-medium text-gray-500">
              <th className="py-3.5 px-6">Complaint ID</th>
              <th className="py-3.5 px-6">Complaint Title</th>
              <th className="py-3.5 px-6">Category</th>
              <th className="py-3.5 px-6">Submission Date</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-sm">

            {loading ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-gray-500">
                  Loading complaints...
                </td>
              </tr>
            ) : complaints.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-gray-500">
                  No complaints found.
                </td>
              </tr>
            ) : (
              complaints.map((item) => (
                <tr key={item.id}>

                  <td className="py-4 px-6 text-gray-500">
                    {item.id.slice(0, 8)}
                  </td>

                  <td className="py-4 px-6 text-gray-900 font-medium">
                    {item.title}
                  </td>

                  <td className="py-4 px-6 text-gray-600">
                    {item.category}
                  </td>

                  <td className="py-4 px-6 text-gray-500">
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>

                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs">
                      {item.status}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-3">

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

export default MyComplaintsTable;
