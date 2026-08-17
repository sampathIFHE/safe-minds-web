"use client";

import React from "react";



import "./layout.css";
import CounsellorSidebar from "@/components/CounsellorSidebar/CounsellorSidebar";
import CounsellorTopbar from "@/components/CounsellorTopbar/CounsellorTopbar";

interface CounsellorLayoutProps {
  children: React.ReactNode;
}

export default function CounsellorLayout({
  children,
}: CounsellorLayoutProps) {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <div
      className={`counsellor-layout ${
        collapsed ? "sidebar-collapsed" : ""
      }`}
    >
      {/* ================================
          SIDEBAR
      ================================= */}

      <aside className="counsellor-sidebar-wrapper">
        <CounsellorSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
        />
      </aside>


      {/* ================================
          RIGHT SIDE
      ================================= */}

      <div className="counsellor-right">

        {/* TOPBAR */}

        <CounsellorTopbar
          counsellorName="Sampath"
          counsellorInitial="S"
        />


        {/* MAIN CONTENT */}

        <main className="counsellor-main">
          {children}
        </main>

      </div>
    </div>
  );
}