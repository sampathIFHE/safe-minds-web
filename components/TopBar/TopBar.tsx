"use client";

import { UserRound } from "lucide-react";
import "./topbar.css";

export default function TopBar() {
  return (
    <header className="topbar">

      {/* Safe Minds Logo */}
      <div className="topbar-logo-wrapper">
        <img
          src="/Safe_Minds_Logo.png"
          alt="Safe Minds"
          className="topbar-logo"
        />
      </div>

      {/* Profile */}
      <button
        type="button"
        className="topbar-profile-button"
        aria-label="Profile"
      >
        <UserRound size={21} />
      </button>

    </header>
  );
}