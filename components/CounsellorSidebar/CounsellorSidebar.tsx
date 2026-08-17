"use client";

import React from "react";

import {
  LayoutDashboard,
  CalendarDays,
  Users,
  ClipboardList,
  BarChart3,
  Clock3,
  Ban,
  UserCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import "./CounsellorSidebar.css";


/* =========================================================
   TYPES
========================================================= */

interface MenuItem {
  label: string;
  path: string;
  icon: React.ElementType;
}

interface CounsellorSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}


/* =========================================================
   MAIN MENU
========================================================= */

const mainMenu: MenuItem[] = [
  {
    label: "Dashboard",
    path: "/counsellor",
    icon: LayoutDashboard,
  },
  {
    label: "Sessions",
    path: "/counsellor/sessions",
    icon: CalendarDays,
  },
  {
    label: "Clients",
    path: "/counsellor/clients",
    icon: Users,
  },
  {
    label: "Assessments",
    path: "/counsellor/assessments",
    icon: ClipboardList,
  },
  {
    label: "Reports",
    path: "/counsellor/reports",
    icon: BarChart3,
  },
];


/* =========================================================
   SCHEDULE MENU
========================================================= */

const scheduleMenu: MenuItem[] = [
  {
    label: "Start Session",
    path: "/counsellor/startSession",
    icon: Clock3,
  },
  {
    label: "Block Time",
    path: "/counsellor/blocks",
    icon: Ban,
  },
];


/* =========================================================
   COMPONENT
========================================================= */

export default function CounsellorSidebar({
  collapsed,
  onToggle,
}: CounsellorSidebarProps) {

  const pathname = usePathname();
  const router = useRouter();


  /* =======================================================
     ACTIVE
  ======================================================= */

  const isActive = (path: string) => {

    if (path === "/counsellor") {
      return pathname === path;
    }

    return pathname.startsWith(path);
  };


  /* =======================================================
     NAVIGATION
  ======================================================= */

  const navigate = (path: string) => {
    router.push(path);
  };


  /* =======================================================
     LOGOUT
  ======================================================= */

  const logout = () => {

    sessionStorage.removeItem(
      "access_token"
    );

    router.push("/login");
  };


  /* =======================================================
     RENDER MENU
  ======================================================= */

  const renderMenu = (items: MenuItem[]) => {

    return items.map((item) => {

      const Icon = item.icon;

      return (
        <button
          key={item.path}
          type="button"
          className={`sidebar-item ${
            isActive(item.path)
              ? "active"
              : ""
          }`}
          onClick={() =>
            navigate(item.path)
          }
          title={
            collapsed
              ? item.label
              : undefined
          }
        >

          <Icon
            size={18}
            strokeWidth={1.8}
          />

          {!collapsed && (
            <span>
              {item.label}
            </span>
          )}

        </button>
      );
    });
  };


  return (
    <aside
      className={`counsellor-sidebar ${
        collapsed
          ? "collapsed"
          : ""
      }`}
    >

      {/* =================================================
          LOGO
      ================================================= */}

      <div className="sidebar-logo">

        <div className="logo-mark">
          SM
        </div>

        {!collapsed && (
          <div className="logo-text">

            <strong>
              Safe Minds
            </strong>

            <span>
              Counsellor Portal
            </span>

          </div>
        )}

      </div>


      {/* =================================================
          COLLAPSE BUTTON
      ================================================= */}

      <button
        type="button"
        className="sidebar-collapse"
        onClick={onToggle}
        aria-label={
          collapsed
            ? "Expand sidebar"
            : "Collapse sidebar"
        }
      >

        {collapsed ? (
          <ChevronRight
            size={14}
          />
        ) : (
          <ChevronLeft
            size={14}
          />
        )}

      </button>


      {/* =================================================
          SIDEBAR CONTENT
      ================================================= */}

      <div className="sidebar-content">


        {/* =================================================
            MAIN
        ================================================= */}

        <section className="sidebar-section">

          {!collapsed && (
            <span className="sidebar-section-title">
              MAIN
            </span>
          )}

          <nav className="sidebar-nav">
            {renderMenu(mainMenu)}
          </nav>

        </section>


        {/* =================================================
            SCHEDULE
        ================================================= */}

        <section className="sidebar-section">

          {!collapsed && (
            <span className="sidebar-section-title">
              SCHEDULE
            </span>
          )}

          <nav className="sidebar-nav">
            {renderMenu(scheduleMenu)}
          </nav>

        </section>

      </div>


      {/* =================================================
          BOTTOM
      ================================================= */}

      <div className="sidebar-bottom">

        {/* PROFILE */}

        <button
          type="button"
          className={`sidebar-item ${
            isActive(
              "/counsellor/profile"
            )
              ? "active"
              : ""
          }`}
          onClick={() =>
            navigate(
              "/counsellor/profile"
            )
          }
          title={
            collapsed
              ? "Profile"
              : undefined
          }
        >

          <UserCircle
            size={18}
            strokeWidth={1.8}
          />

          {!collapsed && (
            <span>
              Profile
            </span>
          )}

        </button>


        {/* LOGOUT */}

        <button
          type="button"
          className="sidebar-item logout-item"
          onClick={logout}
          title={
            collapsed
              ? "Logout"
              : undefined
          }
        >

          <LogOut
            size={18}
            strokeWidth={1.8}
          />

          {!collapsed && (
            <span>
              Logout
            </span>
          )}

        </button>

      </div>

    </aside>
  );
}