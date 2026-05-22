import { Search, Bell } from "lucide-react";

function Topbar() {
  return (
    <header className="h-[72px] border-b border-zinc-200 bg-[#F7F7F5]/80 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-20">
      {/* left */}
      <div>
        <p className="text-sm text-zinc-500">Workspace</p>

        <h1 className="text-[15px] font-medium text-zinc-900 mt-0.5">
          AI Document Intelligence
        </h1>
      </div>

      {/* right */}
      <div className="flex items-center gap-4">
        {/* search */}
        <div className="hidden md:flex items-center gap-3 h-11 w-[320px] rounded-2xl border border-zinc-200 bg-white px-4">
          <Search size={16} className="text-zinc-400" />

          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none text-sm text-zinc-700 placeholder:text-zinc-400"
          />
        </div>

        {/* notifications */}
        <button className="w-11 h-11 rounded-2xl border border-zinc-200 bg-white flex items-center justify-center hover:bg-zinc-50 transition">
          <Bell size={18} className="text-zinc-600" />
        </button>

        {/* profile */}
        <div className="w-11 h-11 rounded-2xl bg-zinc-900 text-white flex items-center justify-center text-sm font-medium">
          YK
        </div>
      </div>
    </header>
  );
}

export default Topbar;
