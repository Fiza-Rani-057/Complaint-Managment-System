function ComplaintsTable() {
  return (
    <section className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-md space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-[#111827]">
          Manage Complaints
        </h2>
        <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]">
          <span>Toggle</span>
          <span className="inline-flex items-center w-11 h-6 rounded-full bg-[#090A0C] p-1">
            <span className="w-4 h-4 rounded-full bg-[#E6FF00] ml-auto" />
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E5E7EB] text-[#6B7280] uppercase tracking-wider">
              <th className="py-3 px-3 w-10">
                <input type="checkbox" className="rounded border-[#D1D5DB]" />
              </th>
              <th className="py-3 px-3 font-bold text-black">Complaint</th>
              <th className="py-3 px-3 font-bold text-black">Manage</th>
              <th className="py-3 px-3 font-bold text-black">Status</th>
              <th className="py-3 px-3 font-bold text-black">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F4F6] text-[#374151]">
          </tbody>
        </table>
      </div>

    </section>
  );
}

export default ComplaintsTable;