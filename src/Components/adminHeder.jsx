function Header() {
  return (
    <header className="h-16 w-full bg-[#FFFFFF]
     border-b border-[#E5E7EB] px-6 flex items-center 
     justify-between gap-4 shadow-md">
      <div className="relative w-full max-w-sm">
        <i
          className="fa-solid fa-magnifying-glass text-xs text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="text"
          placeholder="Search..."
          className="w-full h-9 pl-9 pr-4 
          text-sm text-[#111827] placeholder-[#9CA3AF] bg-[#F9FAFB]
           border border-[#E5E7EB] rounded-lg outline-none 
           focus:border-[#090A0C] transition-colors shadow-sm"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="w-9 h-9 rounded-lg  bg-[#FFFFFF] hover:bg-[#F3F4F6] flex items-center justify-center text-[#4B5563] transition-colors"
          aria-label="Messages"
        >
          <i className="fa-regular fa-envelope text-sm" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="w-9 h-9 rounded-lg  bg-[#FFFFFF] hover:bg-[#F3F4F6] flex items-center justify-center text-[#4B5563] transition-colors"
          aria-label="Notifications"
        >
          <i className="fa-regular fa-bell text-sm" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-[#E5E7EB] cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-[#090A0C] text-[#E6FF00] font-bold text-xs flex items-center justify-center">
            A
          </div>
          <i
            className="fa-solid fa-chevron-down text-[10px] text-[#6B7280]"
            aria-hidden="true"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;