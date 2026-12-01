

const MyComplaintsTable = () => {
  return (
    <div className="w-full bg-white rounded-2xl border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden">
      {/* Top Bar: Title */}
      <div className="flex items-center justify-between px-6 py-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900
           ">My Complaints</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            All complaints submitted by your account
          </p>
        </div>
      </div>

      {/* Table Wrapper */}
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
            {/* Dynamic rows baad mein yahan render hongi */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyComplaintsTable;