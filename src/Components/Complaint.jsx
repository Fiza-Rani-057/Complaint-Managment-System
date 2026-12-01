

const RecentActivityTable = () => {
  return (
    <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden">
      <div className="flex items-center justify-between px-6 py-5 ">
        <h2 className=" text-gray-900 font-bold text-3xl
        ">Recent Activity</h2>

        <button
          type="button"
          className="bg-[#E6FF2B] hover:bg-[#d8f21d] text-gray-900 font-medium text-sm px-5 py-2.5 rounded-xl transition-colors"
        >
          Submit New Complaint
        </button>
      </div>

      {/* Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8F9FA] border-y border-gray-100 text-xs font-medium text-gray-500">
              <th className="py-3.5 px-6">Complaint</th>
              <th className="py-3.5 px-6">Fia ID</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6">Duration</th>
              <th className="py-3.5 px-6 text-right"></th>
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

export default RecentActivityTable;