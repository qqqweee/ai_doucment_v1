import {
  LayoutDashboard,
  Upload,
  FileText,
  BarChart3,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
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
      className={`h-screen shrink-0 border-r border-zinc-200/50 dark:border-zinc-800 bg-white/45 dark:bg-zinc-950/80 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 flex flex-col ${
        collapsed ? "w-[72px]" : "w-[240px]"
      }`}
    >
      {/* top */}
      <div className="h-[64px] px-4 flex items-center justify-between shrink-0 rounded-bl-3xl">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            <h1 className="text-[18px] font-semibold tracking-tight text-zinc-900 dark:text-white">
              InvoiceAI
            </h1>

            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
              Document Intelligence
            </p>
          </motion.div>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className={`rounded-xl text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition-colors ${
            collapsed ? "mx-auto" : ""
          }`}
        >
          {collapsed ? (
            <PanelLeftOpen size={17} />
          ) : (
            <PanelLeftClose size={17} />
          )}
        </Button>
      </div>

      {/* separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-zinc-200/80 dark:via-zinc-800 to-transparent shrink-0" />

      {/* nav */}
      <nav className="flex-1 px-2.5 py-4 space-y-1 overflow-hidden rounded-b-3xl">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={collapsed ? item.label : undefined}
              end={item.path === "/"}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-violet-500/15 dark:text-violet-400 dark:border dark:border-violet-500/20"
                    : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white"
                } ${collapsed ? "justify-center" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} className="shrink-0" />

                  {!collapsed && (
                    <span className="text-sm font-medium truncate">
                      {item.label}
                    </span>
                  )}

                  {collapsed && isActive && (
                    <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1 h-4 rounded-full bg-violet-400" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* bottom card */}
      <div className="p-3 shrink-0">
        <div className="rounded-2xl border border-zinc-200/50 dark:border-zinc-800 bg-white/55 dark:bg-zinc-900/80 backdrop-blur-xl p-3">
          {!collapsed ? (
            <>
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>

                <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  AI Engine Active
                </p>
              </div>

              <p className="text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                Extraction and analytics operational.
              </p>
            </>
          ) : (
            <div className="flex justify-center">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
