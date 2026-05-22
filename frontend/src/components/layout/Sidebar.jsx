import {
  LayoutDashboard,
  Upload,
  FileText,
  BarChart3,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import { Button } from "@/components/ui/button";

function Sidebar({ collapsed, setCollapsed }) {
  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/",
    },

    {
      label: "Upload Invoice",
      icon: Upload,
      path: "/upload",
    },

    {
      label: "Manual Invoice",
      icon: FileText,
      path: "/manual-invoice",
    },

    {
      label: "Analytics",
      icon: BarChart3,
      path: "/analytics",
    },
  ];

  return (
    <aside
      className={`h-screen sticky top-0 border-r border-white/20 bg-white/45 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-all duration-300 flex flex-col ${
        collapsed ? "w-[88px]" : "w-[260px]"
      }`}
    >
      {/* top */}
      <div className="h-[72px] px-5 flex items-center justify-between">
        {!collapsed && (
          <div>
            <h1 className="text-[20px] font-semibold tracking-tight text-zinc-900">
              InvoiceAI
            </h1>

            <p className="text-xs text-zinc-500 mt-0.5">
              Document Intelligence
            </p>
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-xl text-zinc-500 hover:bg-white/60 hover:backdrop-blur-md"
        >
          {collapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </Button>
      </div>

      {/* separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-zinc-200/80 to-transparent" />

      {/* nav */}
      <nav className="flex-1 px-3 py-6 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-3 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? "bg-white/80 backdrop-blur-md border border-white/40 shadow-[0_4px_20px_rgba(0,0,0,0.04)] text-zinc-900"
                    : "text-zinc-500 hover:bg-white/50 hover:backdrop-blur-md hover:text-zinc-900"
                }`
              }
            >
              <Icon size={19} className="shrink-0" />

              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* bottom card */}
      <div className="p-4">
        <div className="rounded-3xl border border-white/30 bg-white/55 backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-4">
          {!collapsed ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>

                <p className="text-sm font-medium text-zinc-800">
                  AI Engine Active
                </p>
              </div>

              <p className="text-xs leading-relaxed text-zinc-500">
                Invoice extraction and analytics systems are operational.
              </p>
            </>
          ) : (
            <div className="flex justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
