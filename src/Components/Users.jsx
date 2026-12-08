
import { useEffect, useState } from "react";
import supabase from "../Pages/supabase";
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  
async function fetchUsers() {
  setLoading(true);

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, role")
    .eq("role", "student");

  if (error) {
    console.log(error.message);
    setLoading(false);
    return;
  }

  const updatedUsers = await Promise.all(
    data.map(async (user) => {
      if (!user.full_name) {
        const { data: authData, error: authError } =
          await supabase.auth.admin.getUserById(user.id);

        return {
          ...user,
          full_name: authError
            ? "Name Not Available"
            : authData.user?.user_metadata?.full_name || "Name Not Available",
        };
      }

      return user;
    })
  );

  setUsers(updatedUsers);
  setLoading(false);
}


  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <section className="bg-white p-6 space-y-5">

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#111827]">
            Manage Users
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            View all registered users
          </p>
        </div>

        <button
          onClick={fetchUsers}
          className="bg-[#090A0C] text-[#E6FF00] px-4 py-2 rounded-lg"
        >
          Refresh
        </button>
      </div>

      <div className="border border-gray-200 rounded-xl overflow-x-auto">
        <table className="w-full text-left text-sm">

          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">Full Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {loading ? (
              <tr>
                <td colSpan="4" className="p-6 text-center">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-6 text-center text-gray-500">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4 font-medium text-gray-900">
                    {user.full_name || "N/A"}
                  </td>
                  <td className="p-4 text-gray-600">
                    {user.email}
                  </td>
                  <td className="p-4">
                    <span className="bg-[#E6FF00] text-black px-3 py-1 rounded-full text-xs font-semibold">
                      {user.role || "student"}
                    </span>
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

export default Users;
