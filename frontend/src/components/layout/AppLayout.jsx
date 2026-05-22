import { useState } from "react";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import PageGlow from "./PageGlow";

function AppLayout({ children }) {
  const [collapsed, setCollapsed] =
    useState(false);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#FFFFFF_0%,#F7F7F5_45%,#F1F1EE_100%)] flex">
      <PageGlow />
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <main className="flex-1 overflow-hidden">
        <Topbar />
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

export default AppLayout;