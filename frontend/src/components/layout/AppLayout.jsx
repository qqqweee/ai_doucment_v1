import { useState } from "react";

import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import AnimatedBackground from "./AnimatedBackground";

import SmoothScroll from "../providers/SmoothScroll";

function AppLayout({ children }) {
  const [collapsed, setCollapsed] =
    useState(false);

  return (
    <div className="h-screen flex overflow-hidden bg-[#fafafa] dark:bg-[#09090b]">
      <AnimatedBackground />

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Topbar />

        <main className="flex-1 min-h-0 overflow-hidden">
          <SmoothScroll>
            <div className="p-6">
              {children}
            </div>
          </SmoothScroll>
        </main>
      </div>
    </div>
  );
}

export default AppLayout;