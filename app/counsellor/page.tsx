"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  Users,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  X,
} from "lucide-react";

import "./counsellor.css";

const todaySessions = [
  {
    id: "1",
    clientName: "Arjun Kumar",
    scheduledStartTime: "2026-08-17T04:30:00.000Z",
    scheduledEndTime: "2026-08-17T05:15:00.000Z",
    status: "BOOKED",
  },
  {
    id: "2",
    clientName: "Sneha Reddy",
    scheduledStartTime: "2026-08-17T05:30:00.000Z",
    scheduledEndTime: "2026-08-17T06:15:00.000Z",
    status: "BOOKED",
  },
  {
    id: "3",
    clientName: "Rahul Sharma",
    scheduledStartTime: "2026-08-17T08:30:00.000Z",
    scheduledEndTime: "2026-08-17T09:15:00.000Z",
    status: "BOOKED",
  },
  {
    id: "4",
    clientName: "Priya Das",
    scheduledStartTime: "2026-08-17T09:30:00.000Z",
    scheduledEndTime: "2026-08-17T10:15:00.000Z",
    status: "BOOKED",
  },
];

const recentActivities = [
  {
    id: 1,
    title: "Assessment completed",
    description:
      "Arjun Kumar completed the assigned assessment.",
    time: "20 min ago",
    type: "assessment",
  },
  {
    id: 2,
    title: "Session completed",
    description:
      "Session with Sneha Reddy was completed.",
    time: "1 hour ago",
    type: "session",
  },
  {
    id: 3,
    title: "New client assigned",
    description:
      "A new client has been assigned to you.",
    time: "Yesterday",
    type: "client",
  },
];

export default function CounsellorHomePage() {
  const router = useRouter();
  const [selectedSession, setSelectedSession] =
    useState<any>(null);

  const [showCancelConfirm, setShowCancelConfirm] =
    useState(false);

  /* ================================
     FORMAT TIME
  ================================= */

  const formatTime = (dateString: string) => {
    if (!dateString) return "--";

    const date = new Date(dateString);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  /* ================================
     FORMAT DATE
  ================================= */

  const formatDate = (dateString: string) => {
    if (!dateString) return "--";

    const date = new Date(dateString);

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  /* ================================
     VIEW SESSION
  ================================= */

  const handleViewSession = (session: any) => {
    setSelectedSession(session);
  };

  /* ================================
     CLOSE DIALOG
  ================================= */

  const handleCloseDialog = () => {
    setSelectedSession(null);
    setShowCancelConfirm(false);
  };

  /* ================================
     CANCEL SESSION
  ================================= */

  const handleCancelSession = () => {
    console.log(
      "Session cancelled:",
      selectedSession?.id
    );

    /*
      Later connect your API here:

      await updateSession(selectedSession.id, {
        status: "CANCELLED_BY_COUNSELLOR",
      });
    */

    setSelectedSession(null);
    setShowCancelConfirm(false);
  };

  return (
    <main className="counsellor-home">

      {/* =================================
          WELCOME
      ================================= */}

      <section className="counsellor-welcome">

        <div>
          <p className="welcome-label">
            Counsellor Dashboard
          </p>

          <h1>
            Good Morning, Dr. Priya
          </h1>

          <p className="welcome-description">
            Here’s an overview of your sessions and
            activities for today.
          </p>
        </div>

        <div className="today-date">
          <CalendarDays size={17} />

          <span>
            Monday, 17 August 2026
          </span>
        </div>

      </section>

      {/* =================================
          SUMMARY CARDS
      ================================= */}

      <section className="summary-grid">

        <div className="summary-card">

          <div className="summary-icon blue">
            <CalendarDays size={21} />
          </div>

          <div className="summary-content">
            <span>Today's Sessions</span>

            <strong>
              4
            </strong>

            <small>
              Scheduled for today
            </small>
          </div>

        </div>

        <div className="summary-card">

          <div className="summary-icon teal">
            <Users size={21} />
          </div>

          <div className="summary-content">
            <span>My Clients</span>

            <strong>
              24
            </strong>

            <small>
              Active clients
            </small>
          </div>

        </div>

        <div className="summary-card">

          <div className="summary-icon green">
            <ClipboardCheck size={21} />
          </div>

          <div className="summary-content">
            <span>Assessments</span>

            <strong>
              6
            </strong>

            <small>
              Pending responses
            </small>
          </div>

        </div>

        <div className="summary-card">

          <div className="summary-icon purple">
            <Clock3 size={21} />
          </div>

          <div className="summary-content">
            <span>Completed</span>

            <strong>
              18
            </strong>

            <small>
              This month
            </small>
          </div>

        </div>

      </section>

      {/* =================================
          MAIN GRID
      ================================= */}

      <section className="dashboard-grid">

        {/* =================================
            TODAY'S SCHEDULE
        ================================= */}

        <div className="dashboard-card schedule-card">

          <div className="card-heading">

            <div>
              <h2>
                Today's Schedule
              </h2>

              <p>
                Your upcoming counselling sessions
              </p>
            </div>

            <button className="view-all-button">
              View All
              <ArrowRight size={15} />
            </button>

          </div>

          <div className="schedule-list">

            {(todaySessions ?? []).map(
              (session: any) => {

                const clientName =
                  session.clientName ||
                  "Client";

                return (
                  <div
                    className="schedule-item"
                    key={session.id}
                  >

                    {/* TIME */}

                    <div className="schedule-time">

                      <span>
                        {formatTime(
                          session.scheduledStartTime
                        )}
                      </span>

                      <small>
                        {formatTime(
                          session.scheduledEndTime
                        )}
                      </small>

                    </div>

                    <div className="schedule-line" />

                    {/* AVATAR */}

                    <div className="client-avatar">
                      {clientName
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    {/* CLIENT */}

                    <div className="schedule-client">

                      <h3>
                        {clientName}
                      </h3>

                    </div>

                    {/* VIEW */}

                    <button
                      className="session-action"
                      onClick={() =>
                        handleViewSession(
                          session
                        )
                      }
                    >
                      View
                    </button>

                  </div>
                );
              }
            )}

          </div>

        </div>

        {/* =================================
            QUICK ACTIONS
        ================================= */}

        <div className="dashboard-card quick-actions-card">

          <div className="card-heading">

            <div>
              <h2>
                Quick Actions
              </h2>

              <p>
                Manage your counselling activities
              </p>
            </div>

          </div>

          <div className="quick-actions">

            <button className="quick-action">

              <span className="quick-action-icon blue">
                <CalendarDays size={19} />
              </span>

              <span onClick={() => router.push("/counsellor/sessions")}>
                <strong>
                  Manage Sessions
                </strong>

                <small>
                  View and manage sessions
                </small>
              </span>

              <ArrowRight size={16} />

            </button>

            <button className="quick-action">

              <span className="quick-action-icon teal">
                <Users size={19} />
              </span>

              <span onClick={() => router.push("/counsellor/clients")}>
                <strong>
                  View Clients
                </strong>

                <small>
                  Manage your clients
                </small>
              </span>

              <ArrowRight size={16} />

            </button>

            <button className="quick-action">

              <span className="quick-action-icon green">
                <ClipboardCheck size={19} />
              </span>

              <span onClick={() => router.push("/counsellor/assessments")}>
                <strong>
                  Assessments
                </strong>

                <small>
                  Create and manage assessments
                </small>
              </span>

              <ArrowRight size={16} />

            </button>

          </div>

        </div>

      </section>

      {/* =================================
          BOTTOM GRID
      ================================= */}

      <section className="bottom-grid">

        {/* RECENT ACTIVITY */}

        <div className="dashboard-card activity-card">

          <div className="card-heading">

            <div>
              <h2>
                Recent Activity
              </h2>

              <p>
                Your latest counselling activities
              </p>
            </div>

            <button className="text-button">
              View All
            </button>

          </div>

          <div className="activity-list">

            {recentActivities.map(
              (activity) => (
                <div
                  className="activity-item"
                  key={activity.id}
                >

                  <div
                    className={`activity-icon ${activity.type}`}
                  >

                    {activity.type ===
                      "assessment" && (
                      <ClipboardCheck
                        size={16}
                      />
                    )}

                    {activity.type ===
                      "session" && (
                      <CheckCircle2
                        size={16}
                      />
                    )}

                    {activity.type ===
                      "client" && (
                      <Users
                        size={16}
                      />
                    )}

                  </div>

                  <div className="activity-content">

                    <h3>
                      {activity.title}
                    </h3>

                    <p>
                      {activity.description}
                    </p>

                  </div>

                  <span className="activity-time">
                    {activity.time}
                  </span>

                </div>
              )
            )}

          </div>

        </div>

        {/* TODAY'S OVERVIEW */}

        <div className="dashboard-card overview-card">

          <div className="card-heading">

            <div>
              <h2>
                Today's Overview
              </h2>

              <p>
                Your schedule at a glance
              </p>
            </div>

          </div>

          <div className="overview-content">

            <div className="overview-progress">

              <div className="progress-circle">

                <div>
                  <strong>
                    2
                  </strong>

                  <span>
                    / 4
                  </span>
                </div>

              </div>

              <div>

                <h3>
                  Sessions Completed
                </h3>

                <p>
                  You have completed 2 of
                  today's scheduled sessions.
                </p>

              </div>

            </div>

            <div className="overview-stat">

              <div className="overview-stat-icon">
                <Clock3 size={17} />
              </div>

              <div>

                <span>
                  Next Session
                </span>

                <strong>
                  02:00 PM
                </strong>

              </div>

            </div>

            <div className="overview-stat">

              <div className="overview-stat-icon green-icon">
                <ClipboardCheck size={17} />
              </div>

              <div>

                <span>
                  Pending Assessments
                </span>

                <strong>
                  6 Responses
                </strong>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =================================
          NOTICE
      ================================= */}

      <div className="dashboard-notice">

        <CircleAlert size={18} />

        <div>

          <strong>
            Remember to update session details
          </strong>

          <p>
            Please make sure session notes and
            status are updated after completing
            each counselling session.
          </p>

        </div>

      </div>

      {/* =================================
          SESSION DETAILS DIALOG
      ================================= */}

      {selectedSession && (
        <div
          className="session-dialog-overlay"
          onClick={handleCloseDialog}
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

                <span className="dialog-label">
                  Session Details
                </span>

                <h2>
                  Counselling Session
                </h2>

              </div>

              <button
                className="dialog-close-button"
                onClick={handleCloseDialog}
              >
                <X size={19} />
              </button>

            </div>

            {/* CLIENT */}

            <div className="dialog-client">

              <div className="dialog-client-avatar">
                {(selectedSession.clientName ||
                  "Client")
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>

                <h3>
                  {selectedSession.clientName ||
                    "Client"}
                </h3>

                <p>
                  Client
                </p>

              </div>

              <span className="dialog-status">
                {selectedSession.status}
              </span>

            </div>

            {/* SESSION INFORMATION */}

            <div className="session-info-grid">

              {/* DATE */}

              <div className="session-info-item">

                <div className="session-info-icon">
                  <CalendarDays size={17} />
                </div>

                <div>

                  <span>
                    Date
                  </span>

                  <strong>
                    {formatDate(
                      selectedSession.scheduledStartTime
                    )}
                  </strong>

                </div>

              </div>

              {/* TIME */}

              <div className="session-info-item">

                <div className="session-info-icon">
                  <Clock3 size={17} />
                </div>

                <div>

                  <span>
                    Time
                  </span>

                  <strong>
                    {formatTime(
                      selectedSession.scheduledStartTime
                    )}{" "}
                    -{" "}
                    {formatTime(
                      selectedSession.scheduledEndTime
                    )}
                  </strong>

                </div>

              </div>

              {/* SESSION NUMBER */}

              <div className="session-info-item">

                <div className="session-info-icon">
                  <ClipboardCheck size={17} />
                </div>

                <div>

                  <span>
                    Session Number
                  </span>

                  <strong>
                    Session #
                    {selectedSession.sessionNumber ||
                      selectedSession.id}
                  </strong>

                </div>

              </div>

              {/* STATUS */}

              <div className="session-info-item">

                <div className="session-info-icon">
                  <CheckCircle2 size={17} />
                </div>

                <div>

                  <span>
                    Status
                  </span>

                  <strong>
                    {selectedSession.status}
                  </strong>

                </div>

              </div>

            </div>

            {/* CLIENT INFORMATION */}

            <div className="dialog-section">

              <h3>
                Client Information
              </h3>

              <div className="client-details">

                <div>
                  <span>
                    Client Name
                  </span>

                  <strong>
                    {selectedSession.clientName ||
                      "Client"}
                  </strong>
                </div>

                <div>
                  <span>
                    Department
                  </span>

                  <strong>
                    Business Management
                  </strong>
                </div>

                <div>
                  <span>
                    School
                  </span>

                  <strong>
                    IBS Hyderabad
                  </strong>
                </div>

                <div>
                  <span>
                    Batch
                  </span>

                  <strong>
                    2025 - 2027
                  </strong>
                </div>

              </div>

            </div>

            {/* ACTIONS */}

            <div className="session-dialog-actions">

              <button
                className="dialog-secondary-button"
                onClick={handleCloseDialog}
              >
                Close
              </button>

              <button
                className="dialog-cancel-button"
                onClick={() =>
                  setShowCancelConfirm(
                    true
                  )
                }
              >
                Cancel Session
              </button>

            </div>

          </div>

        </div>
      )}

      {/* =================================
          CANCEL CONFIRMATION
      ================================= */}

      {showCancelConfirm && (
        <div className="cancel-confirm-overlay">

          <div className="cancel-confirm-dialog">

            <div className="cancel-warning-icon">
              <CircleAlert size={22} />
            </div>

            <h2>
              Cancel Session?
            </h2>

            <p>
              Are you sure you want to cancel
              the counselling session with{" "}

              <strong>
                {selectedSession?.clientName ||
                  "this client"}
              </strong>
              ?
            </p>

            <div className="cancel-confirm-actions">

              <button
                className="dialog-secondary-button"
                onClick={() =>
                  setShowCancelConfirm(
                    false
                  )
                }
              >
                Keep Session
              </button>

              <button
                className="dialog-cancel-button"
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