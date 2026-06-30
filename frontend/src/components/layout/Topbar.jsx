import { Search, Bell, Sun, Moon } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const routeLabels = {
  "/": "Dashboard",
  "/upload": "Upload Invoice",
  "/manual-invoice": "Manual Invoice",
  "/analytics": "Analytics",
};

function Topbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isInvoiceDetail = location.pathname.startsWith("/invoice/");
  const pageLabel = isInvoiceDetail
    ? "Invoice Details"
    : (routeLabels[location.pathname] ?? "InvoiceAI");

  return (
    <header className="h-[64px] border-b border-zinc-200/70 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl px-6 flex items-center justify-between shrink-0 sticky top-0 z-20 shadow-md rounded-br-3xl">
      {/* left */}
      <div>
        <p className="text-[11px] text-zinc-400 font-medium tracking-wide uppercase">
          Workspace
        </p>

        <h2 className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5 leading-none">
          {pageLabel}
        </h2>
      </div>

      {/* right */}
      <div className="flex items-center gap-3">
        {/* search */}
        <div className="hidden md:flex items-center gap-2.5 h-9 w-[260px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 focus-within:border-violet-500 transition-all duration-200">
          <Search size={14} className="text-zinc-400 shrink-0" />

          <input
            type="text"
            placeholder="Search invoices..."
            className="flex-1 bg-transparent outline-none text-sm text-zinc-700 dark:text-zinc-200 placeholder:text-zinc-400"
          />
        </div>

        {/* notifications */}
        <button className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 transition-all duration-200 group">
          <Bell
            size={16}
            className="text-zinc-500 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors"
          />
        </button>

        {/* theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-all duration-200"
        >
          {theme === "dark" ? (
            <Sun size={16} className="text-violet-500" />
          ) : (
            <Moon size={16} className="text-zinc-500" />
          )}
        </button>

        {/* avatar */}
        <div className="w-9 h-9 rounded-xl bg-violet-500 text-white flex items-center justify-center text-xs font-semibold cursor-pointer hover:bg-violet-600 transition-colors duration-200 select-none">
          YK
        </div>
      </div>
    </header>
  );
}

export default Topbar;
