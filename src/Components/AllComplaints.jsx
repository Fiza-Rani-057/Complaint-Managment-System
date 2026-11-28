function ComplaintsTable() {
  return (
    <section className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-xs space-y-4">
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

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <i
            className="fa-solid fa-magnifying-glass text-xs text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-9 pl-8 pr-3 text-xs text-[#111827] placeholder-[#9CA3AF] bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg outline-none focus:border-[#090A0C] transition-colors"
          />
        </div>

        <select className="h-9 px-3 text-xs bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-[#374151] outline-none">
          <option>Filter</option>
        </select>

        <select className="h-9 px-3 text-xs bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-[#374151] outline-none">
          <option>All by</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E5E7EB] text-[#6B7280] uppercase tracking-wider">
              <th className="py-3 px-3 w-10">
                <input type="checkbox" className="rounded border-[#D1D5DB]" />
              </th>
              <th className="py-3 px-3 font-semibold">Complaint</th>
              <th className="py-3 px-3 font-semibold">Manage</th>
              <th className="py-3 px-3 font-semibold">Status</th>
              <th className="py-3 px-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F4F6] text-[#374151]">
            {[
              { id: "000382222", title: "Complaint Form...", status: "Resolved" },
              { id: "000309672", title: "Complaint Form...", status: "Resolved" },
              { id: "000206819", title: "Complaint Form...", status: "Resolved" },
              { id: "000309816", title: "Complaint Form...", status: "Resolved" },
              { id: "000501875", title: "Complaint Form...", status: "Resolved" },
            ].map((row) => (
              <tr key={row.id} className="hover:bg-[#F9FAFB] transition-colors">
                <td className="py-3 px-3">
                  <input type="checkbox" className="rounded border-[#D1D5DB]" />
                </td>
                <td className="py-3 px-3 font-medium text-[#111827]">{row.id}</td>
                <td className="py-3 px-3">{row.title}</td>
                <td className="py-3 px-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#047857] font-medium">
                    {row.status}
                  </span>
                </td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="px-2.5 py-1 rounded-md bg-[#E6FF00] text-[#090A0C] font-semibold hover:bg-[#D9F200] transition-colors"
                    >
                      Change Status
                    </button>
                    <button
                      type="button"
                      className="px-2.5 py-1 rounded-md bg-[#EF4444] text-[#FFFFFF] font-semibold hover:bg-[#DC2626] transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between pt-2 text-xs text-[#6B7280]">
        <span>Showing 1 of 5s</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="w-7 h-7 rounded border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F9FAFB] flex items-center justify-center"
          >
            &lt;
          </button>
          <span className="w-7 h-7 rounded bg-[#090A0C] text-[#E6FF00] font-bold flex items-center justify-center">
            1
          </span>
          <button
            type="button"
            className="w-7 h-7 rounded border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F9FAFB] flex items-center justify-center"
          >
            2
          </button>
          <button
            type="button"
            className="w-7 h-7 rounded border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F9FAFB] flex items-center justify-center"
          >
            &gt;
          </button>
        </div>
      </div>
    </section>
  );
}

export default ComplaintsTable;