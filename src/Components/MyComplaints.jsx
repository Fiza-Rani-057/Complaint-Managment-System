import { useEffect, useState } from "react";
import supabase from "../Pages/supabase";

const MyComplaintsTable = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [editingComplaint, setEditingComplaint] = useState(null);
  const [deleteComplaint, setDeleteComplaint] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    category: "",
    priority: "Medium",
    description: "",
  });

  const [saving, setSaving] = useState(false);
  useEffect(() => {
    fetchComplaints();
  }, []);

  async function fetchComplaints() {
    setLoading(true);

    const { data: userData } = await supabase.auth.getUser();

    if (!userData?.user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("complaints")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error.message);
    } else {
      setComplaints(data || []);
    }

    setLoading(false);
  }
async function handleUpdate(e) {
  e.preventDefault();
  setSaving(true);

  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    alert("Please login again.");
    setSaving(false);
    return;
  }

  const { data, error } = await supabase
    .from("complaints")
    .update({
      title: editForm.title,
      category: editForm.category,
      priority: editForm.priority,
      description: editForm.description,
    })
    .eq("id", editingComplaint.id)
    .eq("user_id", userData.user.id)
    .select();

  if (error) {
    alert(error.message);
  } else if (!data || data.length === 0) {
    alert("Update failed. Check UPDATE RLS policy.");
  } else {
    setComplaints((prev) =>
      prev.map((item) =>
        item.id === editingComplaint.id ? { ...item, ...data[0] } : item
      )
    );

    setEditingComplaint(null);
    alert("Updated Successfully!");
  }

  setSaving(false);
}
  async function handleDelete() {
    const { data, error } = await supabase
      .from("complaints")
      .delete()
      .eq("id", deleteComplaint.id)
      .select();

    if (error) {
      alert(error.message);
    } else if (!data || data.length === 0) {
      alert("Complaint delete nahi hui. Check DELETE RLS policy.");
    } else {
      setComplaints((prev) =>
        prev.filter((item) => item.id !== deleteComplaint.id),
      );

      setDeleteComplaint(null);
      alert("Complaint deleted successfully!");
    }
  }

  return (
    <>
      <div className="w-full bg-white rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="px-6 py-5">
          <h2 className="text-2xl font-bold text-gray-900">My Complaints</h2>

          <p className="text-sm text-gray-500 mt-0.5">
            All complaints submitted by your account
          </p>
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
                  <td colSpan="6" className="py-8 text-center">
                    Loading complaints...
                  </td>
                </tr>
              ) : complaints.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center">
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

                    <td className="py-4 px-6 text-gray-600">{item.category}</td>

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
                        <button
                          onClick={() => setSelectedComplaint(item)}
                          className="text-blue-600 hover:underline"
                        >
                         <i class="fa-solid fa-eye"></i>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingComplaint(item);

                            setEditForm({
                              title: item.title,
                              category: item.category,
                              priority: item.priority,
                              description: item.description,
                            });
                          }}
                          className="text-green-600 hover:underline"
                        >
                          <i class="fa-solid fa-pen-to-square"></i>
                        </button>

                        <button
                          className="text-red-600 hover:underline"
                          onClick={() => setDeleteComplaint(item)}
                        >
                       <i class="fa-solid fa-trash"></i>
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
                className="text-gray-500 hover:text-red-500 text-xl"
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
                <p className="font-semibold text-gray-900">
                  {selectedComplaint.category}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Priority</p>
                <p className="font-semibold text-gray-900">
                  {selectedComplaint.priority}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="text-gray-900">{selectedComplaint.description}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-semibold text-gray-900">
                  {selectedComplaint.status}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Submission Date</p>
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

      {/* Edit Complaint Modal */}

      {editingComplaint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleUpdate}
            className="bg-white rounded-2xl p-6 w-full max-w-lg space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">
                Edit Complaint
              </h2>

              <button
                type="button"
                onClick={() => setEditingComplaint(null)}
                className="text-gray-500 text-xl"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm({ ...editForm, title: e.target.value })
                }
                className="w-full border border-gray-300 rounded-xl p-3 text-gray-900"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={editForm.category}
                onChange={(e) =>
                  setEditForm({ ...editForm, category: e.target.value })
                }
                className="w-full border border-gray-300 rounded-xl p-3 text-gray-900"
                required
              >
                <option value="">Select Category</option>
                <option value="IT">IT</option>
                <option value="Electricity">Electricity</option>
                <option value="Water">Water</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Priority</label>
              <select
                value={editForm.priority}
                onChange={(e) =>
                  setEditForm({ ...editForm, priority: e.target.value })
                }
                className="w-full border border-gray-300 rounded-xl p-3 text-gray-900"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({ ...editForm, description: e.target.value })
                }
                className="w-full border border-gray-300 rounded-xl p-3 text-gray-900"
                rows="4"
                required
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-[#E6FF00] text-black font-semibold py-3 rounded-xl disabled:opacity-50"
            >
              {saving ? "Updating..." : "Save Changes"}
            </button>
          </form>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {deleteComplaint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Delete Complaint?
            </h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this complaint? This action cannot
              be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteComplaint(null)}
                className="px-5 py-2 rounded-xl border border-gray-300 text-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-5 py-2 rounded-xl bg-red-600 text-white font-semibold"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyComplaintsTable;
