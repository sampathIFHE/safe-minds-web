"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  Search,
  Eye,
  X,
  User,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";

import "./sessions.css";

type SessionStatus =
  | "UPCOMING"
  | "COMPLETED"
  | "CANCELLED"
  | "RESCHEDULED";

interface Session {
  id: string;
  sessionNumber: number;
  clientName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: SessionStatus;
  department: string;
  school: string;
  batch: string;
}

const sessions: Session[] = [
  {
    id: "session-001",
    sessionNumber: 1,
    clientName: "Arjun Kumar",
    date: "17 August 2026",
    startTime: "10:00 AM",
    endTime: "10:45 AM",
    status: "UPCOMING",
    department: "Business Management",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
  },
  {
    id: "session-002",
    sessionNumber: 2,
    clientName: "Sneha Reddy",
    date: "17 August 2026",
    startTime: "11:00 AM",
    endTime: "11:45 AM",
    status: "UPCOMING",
    department: "Marketing",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
  },
  {
    id: "session-003",
    sessionNumber: 1,
    clientName: "Rahul Sharma",
    date: "18 August 2026",
    startTime: "10:00 AM",
    endTime: "10:45 AM",
    status: "UPCOMING",
    department: "Finance",
    school: "IBS Hyderabad",
    batch: "2024 - 2026",
  },
  {
    id: "session-004",
    sessionNumber: 3,
    clientName: "Priya Das",
    date: "14 August 2026",
    startTime: "02:00 PM",
    endTime: "02:45 PM",
    status: "COMPLETED",
    department: "Human Resources",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
  },
  {
    id: "session-005",
    sessionNumber: 2,
    clientName: "Kiran Rao",
    date: "13 August 2026",
    startTime: "11:00 AM",
    endTime: "11:45 AM",
    status: "COMPLETED",
    department: "Business Management",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
  },
  {
    id: "session-006",
    sessionNumber: 1,
    clientName: "Vishal Kumar",
    date: "12 August 2026",
    startTime: "03:00 PM",
    endTime: "03:45 PM",
    status: "CANCELLED",
    department: "Finance",
    school: "IBS Hyderabad",
    batch: "2024 - 2026",
  },
  {
    id: "session-007",
    sessionNumber: 2,
    clientName: "Ananya Singh",
    date: "11 August 2026",
    startTime: "10:00 AM",
    endTime: "10:45 AM",
    status: "RESCHEDULED",
    department: "Marketing",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
  },
];

export default function CounsellorSessionsPage() {
  const [activeFilter, setActiveFilter] =
    useState<"ALL" | SessionStatus>("ALL");

  const [search, setSearch] = useState("");

  const [selectedSession, setSelectedSession] =
    useState<Session | null>(null);

  const [showCancelConfirm, setShowCancelConfirm] =
    useState(false);

  const filteredSessions = sessions.filter((session) => {
    const matchesFilter =
      activeFilter === "ALL" ||
      session.status === activeFilter;

    const matchesSearch =
      session.clientName
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getStatusLabel = (
    status: SessionStatus
  ) => {
    switch (status) {
      case "UPCOMING":
        return "Upcoming";

      case "COMPLETED":
        return "Completed";

      case "CANCELLED":
        return "Cancelled";

      case "RESCHEDULED":
        return "Rescheduled";

      default:
        return status;
    }
  };

  const handleCancelSession = () => {
    if (!selectedSession) return;

    console.log(
      "Cancel session:",
      selectedSession.id
    );

    /*
      Later connect your API:

      await updateSession(selectedSession.id, {
        status: "CANCELLED_BY_COUNSELLOR",
      });
    */

    setShowCancelConfirm(false);
    setSelectedSession(null);
  };

  return (
    <main className="counsellor-sessions">

      {/* =================================
          PAGE HEADER
      ================================= */}

      <section className="sessions-header">

        <div>
          <span className="page-label">
            SESSION MANAGEMENT
          </span>

          <h1>
            My Sessions
          </h1>

          <p>
            View and manage your counselling
            sessions.
          </p>
        </div>

        <div className="session-summary">

          <div>
            <strong>
              {sessions.length}
            </strong>

            <span>
              Total Sessions
            </span>
          </div>

          <div>
            <strong>
              {
                sessions.filter(
                  (session) =>
                    session.status ===
                    "UPCOMING"
                ).length
              }
            </strong>

            <span>
              Upcoming
            </span>
          </div>

        </div>

      </section>

      {/* =================================
          FILTER CARDS
      ================================= */}

      <section className="session-stat-grid">

        <button
          className={`session-stat ${
            activeFilter === "ALL"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveFilter("ALL")
          }
        >
          <div className="session-stat-icon blue">
            <CalendarDays size={19} />
          </div>

          <div>
            <strong>
              {sessions.length}
            </strong>

            <span>
              All Sessions
            </span>
          </div>
        </button>

        <button
          className={`session-stat ${
            activeFilter === "UPCOMING"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveFilter("UPCOMING")
          }
        >
          <div className="session-stat-icon teal">
            <Clock3 size={19} />
          </div>

          <div>
            <strong>
              {
                sessions.filter(
                  (session) =>
                    session.status ===
                    "UPCOMING"
                ).length
              }
            </strong>

            <span>
              Upcoming
            </span>
          </div>
        </button>

        <button
          className={`session-stat ${
            activeFilter === "COMPLETED"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveFilter("COMPLETED")
          }
        >
          <div className="session-stat-icon green">
            <CheckCircle2 size={19} />
          </div>

          <div>
            <strong>
              {
                sessions.filter(
                  (session) =>
                    session.status ===
                    "COMPLETED"
                ).length
              }
            </strong>

            <span>
              Completed
            </span>
          </div>
        </button>

        <button
          className={`session-stat ${
            activeFilter === "CANCELLED"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveFilter("CANCELLED")
          }
        >
          <div className="session-stat-icon red">
            <XCircle size={19} />
          </div>

          <div>
            <strong>
              {
                sessions.filter(
                  (session) =>
                    session.status ===
                    "CANCELLED"
                ).length
              }
            </strong>

            <span>
              Cancelled
            </span>
          </div>
        </button>

      </section>

      {/* =================================
          SESSIONS CARD
      ================================= */}

      <section className="sessions-card">

        {/* TOP */}

        <div className="sessions-card-header">

          <div>
            <h2>
              Sessions
            </h2>

            <p>
              Manage your counselling appointments
            </p>
          </div>

          <div className="session-search">

            <Search size={15} />

            <input
              type="text"
              placeholder="Search client..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* FILTER TABS */}

        <div className="session-tabs">

          <button
            className={
              activeFilter === "ALL"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveFilter("ALL")
            }
          >
            All
          </button>

          <button
            className={
              activeFilter === "UPCOMING"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveFilter("UPCOMING")
            }
          >
            Upcoming
          </button>

          <button
            className={
              activeFilter === "COMPLETED"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveFilter("COMPLETED")
            }
          >
            Completed
          </button>

          <button
            className={
              activeFilter === "RESCHEDULED"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveFilter("RESCHEDULED")
            }
          >
            Rescheduled
          </button>

          <button
            className={
              activeFilter === "CANCELLED"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveFilter("CANCELLED")
            }
          >
            Cancelled
          </button>

        </div>

        {/* SESSION LIST */}

        <div className="sessions-list">

          {filteredSessions.length === 0 ? (
            <div className="empty-sessions">

              <CalendarDays size={30} />

              <h3>
                No sessions found
              </h3>

              <p>
                There are no sessions matching
                your search.
              </p>

            </div>
          ) : (
            filteredSessions.map(
              (session) => (
                <div
                  className="session-row"
                  key={session.id}
                >

                  {/* DATE */}

                  <div className="session-date">

                    <CalendarDays size={16} />

                    <div>
                      <strong>
                        {session.date}
                      </strong>

                      <span>
                        Session #
                        {session.sessionNumber}
                      </span>
                    </div>

                  </div>

                  {/* CLIENT */}

                  <div className="session-client">

                    <div className="session-client-avatar">
                      {session.clientName
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <strong>
                        {session.clientName}
                      </strong>

                      <span>
                        {session.department}
                      </span>
                    </div>

                  </div>

                  {/* TIME */}

                  <div className="session-time">

                    <Clock3 size={15} />

                    <div>
                      <strong>
                        {session.startTime}
                      </strong>

                      <span>
                        {session.endTime}
                      </span>
                    </div>

                  </div>

                  {/* STATUS */}

                  <span
                    className={`session-status ${session.status.toLowerCase()}`}
                  >
                    {getStatusLabel(
                      session.status
                    )}
                  </span>

                  {/* VIEW */}

                  <button
                    className="session-view-button"
                    onClick={() =>
                      setSelectedSession(
                        session
                      )
                    }
                  >
                    <Eye size={15} />

                    View
                  </button>

                </div>
              )
            )
          )}

        </div>

      </section>

      {/* =================================
          SESSION DETAILS DIALOG
      ================================= */}

      {selectedSession && (
        <div
          className="session-dialog-overlay"
          onClick={() =>
            setSelectedSession(null)
          }
        >

          <div
            className="session-dialog"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* HEADER */}

            <div className="session-dialog-header">

              <div>
                <span>
                  SESSION DETAILS
                </span>

                <h2>
                  Counselling Session
                </h2>
              </div>

              <button
                onClick={() =>
                  setSelectedSession(null)
                }
              >
                <X size={18} />
              </button>

            </div>

            {/* CLIENT */}

            <div className="dialog-client">

              <div className="dialog-avatar">
                {selectedSession.clientName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>
                <h3>
                  {selectedSession.clientName}
                </h3>

                <p>
                  Client
                </p>
              </div>

              <span
                className={`session-status ${selectedSession.status.toLowerCase()}`}
              >
                {getStatusLabel(
                  selectedSession.status
                )}
              </span>

            </div>

            {/* DETAILS */}

            <div className="dialog-details">

              <div>
                <span>
                  <CalendarDays size={14} />
                  Date
                </span>

                <strong>
                  {selectedSession.date}
                </strong>
              </div>

              <div>
                <span>
                  <Clock3 size={14} />
                  Time
                </span>

                <strong>
                  {selectedSession.startTime}
                  {" - "}
                  {selectedSession.endTime}
                </strong>
              </div>

              <div>
                <span>
                  <User size={14} />
                  Session Number
                </span>

                <strong>
                  Session #
                  {selectedSession.sessionNumber}
                </strong>
              </div>

              <div>
                <span>
                  <CheckCircle2 size={14} />
                  Status
                </span>

                <strong>
                  {getStatusLabel(
                    selectedSession.status
                  )}
                </strong>
              </div>

            </div>

            {/* CLIENT INFORMATION */}

            <div className="dialog-client-info">

              <h3>
                Client Information
              </h3>

              <div className="client-info-grid">

                <div>
                  <span>
                    Client Name
                  </span>

                  <strong>
                    {selectedSession.clientName}
                  </strong>
                </div>

                <div>
                  <span>
                    Department
                  </span>

                  <strong>
                    {selectedSession.department}
                  </strong>
                </div>

                <div>
                  <span>
                    School
                  </span>

                  <strong>
                    {selectedSession.school}
                  </strong>
                </div>

                <div>
                  <span>
                    Batch
                  </span>

                  <strong>
                    {selectedSession.batch}
                  </strong>
                </div>

              </div>

            </div>

            {/* ACTIONS */}

            <div className="dialog-actions">

              <button
                className="dialog-close"
                onClick={() =>
                  setSelectedSession(null)
                }
              >
                Close
              </button>

              {selectedSession.status ===
                "UPCOMING" && (
                <button
                  className="dialog-cancel"
                  onClick={() =>
                    setShowCancelConfirm(
                      true
                    )
                  }
                >
                  Cancel Session
                </button>
              )}

            </div>

          </div>

        </div>
      )}

      {/* =================================
          CANCEL CONFIRMATION
      ================================= */}

      {showCancelConfirm &&
        selectedSession && (
          <div className="cancel-overlay">

            <div className="cancel-dialog">

              <div className="cancel-icon">
                <XCircle size={22} />
              </div>

              <h2>
                Cancel Session?
              </h2>

              <p>
                Are you sure you want to cancel
                the session with{" "}
                <strong>
                  {selectedSession.clientName}
                </strong>
                ?
              </p>

              <div className="cancel-actions">

                <button
                  className="dialog-close"
                  onClick={() =>
                    setShowCancelConfirm(
                      false
                    )
                  }
                >
                  Keep Session
                </button>

                <button
                  className="dialog-cancel"
                  onClick={
                    handleCancelSession
                  }
                >
                  Yes, Cancel
                </button>

              </div>

            </div>

          </div>
        )}

    </main>
  );
}