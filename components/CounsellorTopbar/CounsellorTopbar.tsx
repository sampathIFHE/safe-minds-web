"use client";

import React from "react";

import {
  Bell,
  ChevronDown,
  UserCircle,
} from "lucide-react";

import "./CounsellorTopbar.css";


interface CounsellorTopbarProps {
  counsellorName?: string;
  counsellorInitial?: string;
}


export default function CounsellorTopbar({
  counsellorName = "Counsellor",
  counsellorInitial = "C",
}: CounsellorTopbarProps) {

  const [
    showProfileMenu,
    setShowProfileMenu,
  ] = React.useState(false);


  return (
    <header className="counsellor-topbar">

      {/* =========================================
          LEFT
      ========================================= */}

      <div className="topbar-left">

         <div className="topbar-logo-wrapper">
        <img
          src="/Safe_Minds_Logo.png"
          alt="Safe Minds"
          className="topbar-logo"
        />
      </div>

      </div>


      {/* =========================================
          RIGHT
      ========================================= */}

      <div className="topbar-right">


        {/* NOTIFICATION */}

        <button
          type="button"
          className="notification-button"
          aria-label="Notifications"
        >

          <Bell size={18} />

          <span className="notification-dot" />

        </button>


        {/* DIVIDER */}

        <div className="topbar-divider" />


        {/* PROFILE */}

        <button
          type="button"
          className="topbar-profile"
          onClick={() =>
            setShowProfileMenu(
              (prev) => !prev
            )
          }
        >

          <div className="topbar-avatar">
            {counsellorInitial}
          </div>


          <div className="topbar-user">

            <strong>
              {counsellorName}
            </strong>

            <span>
              Counsellor
            </span>

          </div>


          <ChevronDown
            size={14}
            className={
              showProfileMenu
                ? "profile-chevron rotate"
                : "profile-chevron"
            }
          />

        </button>


        {/* =====================================
            PROFILE MENU
        ====================================== */}

        {showProfileMenu && (

          <div className="topbar-profile-menu">

            <button
              type="button"
            >
              <UserCircle size={15} />
              Profile
            </button>

            <button
              type="button"
            >
              <Bell size={15} />
              Notifications
            </button>

          </div>

        )}

      </div>

    </header>
  );
}