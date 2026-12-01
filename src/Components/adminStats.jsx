function StatsCards() {
  return (
    <section className="space-y-4 p-2">
      <h1 className="text-2xl font-bold text-[#111827] tracking-tight p-2">
        All Complaints
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          className="bg-[#FFFFFF] border border-[#E5E7EB]
         rounded-xl p-5 flex flex-col items-start gap-3 shadow-md"
        >
          <div className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00] flex items-center justify-center">
            <i
              className="fa-solid fa-folder-open text-base"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Total</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">0</p>
          </div>
        </div>

        <div
          className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5
         flex flex-col items-start gap-3 shadow-md"
        >
          <div
            className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00]
           flex items-center justify-center "
          >
            <i className="fa-regular fa-clock text-base" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Pending Action</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">0</p>
          </div>
        </div>

        <div
          className="bg-[#FFFFFF] border border-[#E5E7EB] 
        rounded-xl p-5 flex flex-col items-start gap-3 shadow-md"
        >
          <div className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00] flex items-center justify-center">
            <i className="fa-solid fa-bolt text-base" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Urgent</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">0</p>
          </div>
        </div>

        <div
          className="bg-[#FFFFFF] border border-[#E5E7EB] 
        rounded-xl p-5 flex flex-col items-start gap-3 shadow-md"
        >
          <div className="w-11 h-11 rounded-lg bg-[#090A0C] text-[#E6FF00] flex items-center justify-center">
            <i
              className="fa-solid fa-circle-check text-base"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Resolved Today</p>
            <p className="text-2xl font-bold text-[#111827] mt-0.5">0</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsCards;
