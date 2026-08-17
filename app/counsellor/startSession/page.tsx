"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  UserRound,
  Video,
  MapPin,
  MoreVertical,
  Play,
  UserX,
  XCircle,
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Save,
  Square,
  X,
} from "lucide-react";

import "./startSession.css";

type SessionStatus =
  | "UPCOMING"
  | "ONGOING"
  | "COMPLETED"
  | "NO_SHOW"
  | "CANCELLED";

type BookingType =
  | "ONLINE"
  | "WALK_IN";

interface Session {
  id: string;
  clientName: string;
  clientId: string;
  date: string;
  startTime: string;
  endTime: string;
  bookingType: BookingType;
  status: SessionStatus;
  sessionNumber: number;
  department?: string;
  school?: string;
  batch?: string;
}

interface Assessment {
  id: string;
  title: string;
  description: string;
}

const initialSessions: Session[] = [
  {
    id: "session-1",
    clientName: "Arjun Kumar",
    clientId: "STU001",
    date: "2026-08-17",
    startTime: "10:00 AM",
    endTime: "10:45 AM",
    bookingType: "ONLINE",
    status: "UPCOMING",
    sessionNumber: 3,
    department: "MBA",
    school: "IBS Hyderabad",
    batch: "2025-27",
  },
  {
    id: "session-2",
    clientName: "Rahul Mehta",
    clientId: "STU002",
    date: "2026-08-17",
    startTime: "11:00 AM",
    endTime: "11:45 AM",
    bookingType: "WALK_IN",
    status: "UPCOMING",
    sessionNumber: 1,
    department: "BBA",
    school: "IBS Hyderabad",
    batch: "2026-29",
  },
  {
    id: "session-3",
    clientName: "Priya Sharma",
    clientId: "STU003",
    date: "2026-08-17",
    startTime: "02:00 PM",
    endTime: "02:45 PM",
    bookingType: "ONLINE",
    status: "UPCOMING",
    sessionNumber: 5,
    department: "MBA",
    school: "IBS Hyderabad",
    batch: "2025-27",
  },
  {
    id: "session-4",
    clientName: "Vikram Singh",
    clientId: "STU004",
    date: "2026-08-17",
    startTime: "03:00 PM",
    endTime: "03:45 PM",
    bookingType: "ONLINE",
    status: "COMPLETED",
    sessionNumber: 2,
    department: "BBA",
    school: "IBS Hyderabad",
    batch: "2026-29",
  },
];

const assessments: Assessment[] = [
  {
    id: "assessment-1",
    title: "Initial Mental Health Assessment",
    description:
      "General counselling assessment",
  },
  {
    id: "assessment-2",
    title: "Stress & Anxiety Assessment",
    description:
      "Measures stress and anxiety levels",
  },
  {
    id: "assessment-3",
    title: "Academic Wellbeing Assessment",
    description:
      "Academic and student wellbeing",
  },
  {
    id: "assessment-4",
    title: "Follow-up Assessment",
    description:
      "Follow-up counselling assessment",
  },
];

export default function CounsellorSessions() {
  const [sessions, setSessions] =
    useState<Session[]>(
      initialSessions
    );

  const [selectedSession, setSelectedSession] =
    useState<Session | null>(null);

  const [showActionDialog, setShowActionDialog] =
    useState(false);

  const [showCancelDialog, setShowCancelDialog] =
    useState(false);

  const [showNoShowDialog, setShowNoShowDialog] =
    useState(false);

  const [activeSession, setActiveSession] =
    useState<Session | null>(null);

  const [notes, setNotes] =
    useState("");

  const [severity, setSeverity] =
    useState<number | "">("");

  const [critical, setCritical] =
    useState(false);

  const [assignedAssessment, setAssignedAssessment] =
    useState("");

  const [activeTab, setActiveTab] =
    useState<
      "TODAY" | "UPCOMING" | "COMPLETED"
    >("TODAY");

  const [isSaving, setIsSaving] =
    useState(false);

  /* =========================================
     FILTER SESSIONS
  ========================================= */

  const filteredSessions = useMemo(() => {
    if (activeTab === "TODAY") {
      return sessions.filter(
        (session) =>
          session.date === "2026-08-17" &&
          session.status !== "CANCELLED" &&
          session.status !== "NO_SHOW"
      );
    }

    if (activeTab === "UPCOMING") {
      return sessions.filter(
        (session) =>
          session.status === "UPCOMING"
      );
    }

    return sessions.filter(
      (session) =>
        session.status === "COMPLETED"
    );
  }, [sessions, activeTab]);

  /* =========================================
     OPEN SESSION
  ========================================= */

  const openSession = (
    session: Session
  ) => {
    setSelectedSession(session);

    if (
      session.status === "ONGOING"
    ) {
      setActiveSession(session);

      setShowActionDialog(false);

      return;
    }

    setShowActionDialog(true);
  };

  /* =========================================
     START SESSION
  ========================================= */

  const startSession = async () => {
    if (!selectedSession) {
      return;
    }

    setIsSaving(true);

    try {
      /*
        Backend:

        PATCH /sessions/:id/start
      */

      const updatedSession: Session = {
        ...selectedSession,
        status: "ONGOING",
      };

      setSessions((current) =>
        current.map((session) =>
          session.id ===
          selectedSession.id
            ? updatedSession
            : session
        )
      );

      setActiveSession(
        updatedSession
      );

      setSelectedSession(
        updatedSession
      );

      setShowActionDialog(false);

      setNotes("");
      setSeverity("");
      setCritical(false);
      setAssignedAssessment("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  /* =========================================
     NO SHOW
  ========================================= */

  const confirmNoShow = async () => {
    if (!selectedSession) {
      return;
    }

    setIsSaving(true);

    try {
      /*
        Backend:

        PATCH /sessions/:id/no-show
      */

      setSessions((current) =>
        current.map((session) =>
          session.id ===
          selectedSession.id
            ? {
                ...session,
                status: "NO_SHOW",
              }
            : session
        )
      );

      setShowNoShowDialog(false);

      setShowActionDialog(false);

      setSelectedSession(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  /* =========================================
     CANCEL SESSION
  ========================================= */

  const confirmCancel = async () => {
    if (!selectedSession) {
      return;
    }

    setIsSaving(true);

    try {
      /*
        Backend:

        PATCH /sessions/:id/cancel

        Status:
        CANCELLED_BY_COUNSELLOR
      */

      setSessions((current) =>
        current.map((session) =>
          session.id ===
          selectedSession.id
            ? {
                ...session,
                status: "CANCELLED",
              }
            : session
        )
      );

      setShowCancelDialog(false);

      setShowActionDialog(false);

      setSelectedSession(null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  /* =========================================
     SAVE NOTES
  ========================================= */

  const saveSessionDetails =
    async () => {
      if (!activeSession) {
        return;
      }

      if (!severity) {
        alert(
          "Please select severity."
        );

        return;
      }

      setIsSaving(true);

      try {
        /*
          Backend:

          PATCH /sessions/:id/details

          {
            notes,
            severity,
            critical,
            assessmentId
          }
        */

        console.log({
          sessionId:
            activeSession.id,
          notes,
          severity,
          critical,
          assignedAssessment,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setIsSaving(false);
      }
    };

  /* =========================================
     END SESSION
  ========================================= */

  const endSession =
    async () => {
      if (!activeSession) {
        return;
      }

      if (!severity) {
        alert(
          "Please select severity before ending the session."
        );

        return;
      }

      setIsSaving(true);

      try {
        /*
          Backend:

          PATCH /sessions/:id/end

          {
            notes,
            severity,
            critical,
            assessmentId
          }
        */

        setSessions((current) =>
          current.map((session) =>
            session.id ===
            activeSession.id
              ? {
                  ...session,
                  status:
                    "COMPLETED",
                }
              : session
          )
        );

        setActiveSession(null);

        setSelectedSession(null);

        setNotes("");
        setSeverity("");
        setCritical(false);
        setAssignedAssessment("");
      } catch (error) {
        console.error(error);
      } finally {
        setIsSaving(false);
      }
    };

  /* =========================================
     STATUS BADGE
  ========================================= */

  const renderStatus = (
    status: SessionStatus
  ) => {
    const config = {
      UPCOMING: {
        label: "Upcoming",
        className:
          "status-upcoming",
      },
      ONGOING: {
        label: "Ongoing",
        className:
          "status-ongoing",
      },
      COMPLETED: {
        label: "Completed",
        className:
          "status-completed",
      },
      NO_SHOW: {
        label: "No Show",
        className:
          "status-no-show",
      },
      CANCELLED: {
        label: "Cancelled",
        className:
          "status-cancelled",
      },
    };

    return (
      <span
        className={`session-status ${config[status].className}`}
      >
        {config[status].label}
      </span>
    );
  };

  return (
    <div className="counsellor-sessions">

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="sessions-header">

        <div>
          <h1>
            Counselling Sessions
          </h1>

          <p>
            Manage and conduct your
            counselling sessions
          </p>
        </div>

        <div className="today-date">

          <CalendarDays size={17} />

          <span>
            Monday, 17 Aug 2026
          </span>

        </div>

      </div>


      {/* =====================================
          TABS
      ====================================== */}

      <div className="session-tabs">

        <button
          className={
            activeTab === "TODAY"
              ? "session-tab active"
              : "session-tab"
          }
          onClick={() =>
            setActiveTab("TODAY")
          }
        >
          Today
        </button>

        <button
          className={
            activeTab === "UPCOMING"
              ? "session-tab active"
              : "session-tab"
          }
          onClick={() =>
            setActiveTab("UPCOMING")
          }
        >
          Upcoming
        </button>

        <button
          className={
            activeTab === "COMPLETED"
              ? "session-tab active"
              : "session-tab"
          }
          onClick={() =>
            setActiveTab("COMPLETED")
          }
        >
          Completed
        </button>

      </div>


      {/* =====================================
          SESSION LIST
      ====================================== */}

      <div className="sessions-card">

        <div className="sessions-card-header">

          <div>

            <h2>
              {activeTab === "TODAY"
                ? "Today's Sessions"
                : activeTab ===
                  "UPCOMING"
                ? "Upcoming Sessions"
                : "Completed Sessions"}
            </h2>

            <p>
              Click a session to view
              available actions
            </p>

          </div>

          <span className="session-count">
            {filteredSessions.length}
          </span>

        </div>


        <div className="sessions-list">

          {filteredSessions.length ===
          0 ? (

            <div className="empty-sessions">

              <CalendarDays
                size={28}
              />

              <h3>
                No sessions found
              </h3>

              <p>
                There are no sessions
                available in this section.
              </p>

            </div>

          ) : (

            filteredSessions.map(
              (session) => (

                <button
                  key={session.id}
                  className={`session-row ${
                    session.status ===
                    "ONGOING"
                      ? "session-row-ongoing"
                      : ""
                  }`}
                  onClick={() =>
                    openSession(
                      session
                    )
                  }
                >

                  {/* Time */}

                  <div className="session-time">

                    <strong>
                      {session.startTime}
                    </strong>

                    <span>
                      {session.endTime}
                    </span>

                  </div>


                  {/* Client */}

                  <div className="session-client">

                    <div className="client-avatar">
                      {session.clientName
                        .charAt(0)}
                    </div>

                    <div>

                      <strong>
                        {
                          session.clientName
                        }
                      </strong>

                      <span>
                        {
                          session.clientId
                        }
                        {" • "}
                        Session{" "}
                        {
                          session.sessionNumber
                        }
                      </span>

                    </div>

                  </div>


                  {/* Details */}

                  <div className="session-details">

                    <span>

                      {session.bookingType ===
                      "ONLINE" ? (
                        <>
                          <MapPin
                            size={13}
                          />
                          Online
                        </>
                      ) : (
                        <>
                          <MapPin
                            size={13}
                          />
                          Walk-in
                        </>
                      )}

                    </span>

                    {session.department && (
                      <span>
                        {
                          session.department
                        }
                      </span>
                    )}

                  </div>


                  {/* Status */}

                  <div>
                    {renderStatus(
                      session.status
                    )}
                  </div>


                  {/* Action */}

                  <div className="session-arrow">

                    <MoreVertical
                      size={18}
                    />

                  </div>

                </button>

              )
            )

          )}

        </div>

      </div>


      {/* =====================================
          SESSION ACTION DIALOG
      ====================================== */}

      {showActionDialog &&
        selectedSession && (

          <div className="modal-overlay">

            <div className="action-dialog">

              <div className="dialog-header">

                <div>

                  <span className="dialog-label">
                    Counselling Session
                  </span>

                  <h2>
                    {
                      selectedSession.clientName
                    }
                  </h2>

                  <p>
                    {
                      selectedSession.date
                    }
                    {" • "}
                    {
                      selectedSession.startTime
                    }
                    {" - "}
                    {
                      selectedSession.endTime
                    }
                  </p>

                </div>

                <button
                  className="dialog-close"
                  onClick={() => {
                    setShowActionDialog(
                      false
                    );

                    setSelectedSession(
                      null
                    );
                  }}
                >
                  <X size={19} />
                </button>

              </div>


              <div className="dialog-client-info">

                <div className="dialog-avatar">

                  {
                    selectedSession.clientName.charAt(
                      0
                    )
                  }

                </div>

                <div>

                  <strong>
                    {
                      selectedSession.clientName
                    }
                  </strong>

                  <span>
                    {
                      selectedSession.clientId
                    }
                    {" • "}
                    {
                      selectedSession.department
                    }
                  </span>

                </div>

              </div>


              <div className="dialog-actions">

                {/* START */}

                <button
                  className="start-session-action"
                  onClick={
                    startSession
                  }
                  disabled={
                    isSaving
                  }
                >

                  <div className="action-icon">
                    <Play
                      size={19}
                      fill="currentColor"
                    />
                  </div>

                  <div>

                    <strong>
                      Start Session
                    </strong>

                    <span>
                      Begin the counselling
                      session
                    </span>

                  </div>

                </button>


                {/* NO SHOW */}

                <button
                  className="no-show-action"
                  onClick={() =>
                    setShowNoShowDialog(
                      true
                    )
                  }
                >

                  <div className="action-icon">
                    <UserX size={19} />
                  </div>

                  <div>

                    <strong>
                      No Show
                    </strong>

                    <span>
                      Client did not attend
                    </span>

                  </div>

                </button>


                {/* CANCEL */}

                <button
                  className="cancel-session-action"
                  onClick={() =>
                    setShowCancelDialog(
                      true
                    )
                  }
                >

                  <div className="action-icon">
                    <XCircle size={19} />
                  </div>

                  <div>

                    <strong>
                      Cancel
                    </strong>

                    <span>
                      Cancel this session
                    </span>

                  </div>

                </button>

              </div>

            </div>

          </div>

        )}


      {/* =====================================
          ACTIVE SESSION
      ====================================== */}

      {activeSession && (

        <div className="modal-overlay">

          <div className="active-session-modal">

            {/* Header */}

            <div className="active-session-header">

              <div className="active-client">

                <div className="active-client-avatar">

                  {
                    activeSession.clientName.charAt(
                      0
                    )
                  }

                </div>

                <div>

                  <span>
                    Active Session
                  </span>

                  <h2>
                    {
                      activeSession.clientName
                    }
                  </h2>

                  <p>
                    {
                      activeSession.startTime
                    }
                    {" - "}
                    {
                      activeSession.endTime
                    }
                    {" • Session "}
                    {
                      activeSession.sessionNumber
                    }
                  </p>

                </div>

              </div>


              <div className="live-indicator">

                <span />

                Live

              </div>

            </div>


            {/* Body */}

            <div className="active-session-body">

              {/* Notes */}

              <div className="session-field">

                <div className="field-heading">

                  <div>

                    <label>
                      Session Notes
                    </label>

                    <span>
                      Key points noticed during
                      the session
                    </span>

                  </div>

                  <span className="optional-label">
                    Short notes
                  </span>

                </div>


                <textarea
                  className="session-notes"
                  value={notes}
                  onChange={(event) =>
                    setNotes(
                      event.target.value
                    )
                  }
                  placeholder="Write the key points, observations, concerns, or important details discussed during the session..."
                  rows={7}
                />

              </div>


              {/* Severity */}

              <div className="session-field">

                <div className="field-heading">

                  <div>

                    <label>
                      Severity
                    </label>

                    <span>
                      Rate the current concern
                      level
                    </span>

                  </div>

                  <span className="required-label">
                    Required
                  </span>

                </div>


                <div className="severity-options">

                  {[1, 2, 3, 4, 5].map(
                    (value) => (

                      <button
                        key={value}
                        type="button"
                        className={
                          severity ===
                          value
                            ? "severity-option selected"
                            : "severity-option"
                        }
                        onClick={() =>
                          setSeverity(
                            value
                          )
                        }
                      >

                        <strong>
                          {value}
                        </strong>

                        <span>
                          {value === 1
                            ? "Low"
                            : value === 2
                            ? "Mild"
                            : value === 3
                            ? "Moderate"
                            : value === 4
                            ? "High"
                            : "Severe"}
                        </span>

                      </button>

                    )
                  )}

                </div>

              </div>


              {/* Critical */}

              <div className="critical-row">

                <div className="critical-info">

                  <div className="critical-icon">

                    <AlertTriangle
                      size={18}
                    />

                  </div>

                  <div>

                    <strong>
                      Critical
                    </strong>

                    <span>
                      Mark if the session requires
                      immediate attention
                    </span>

                  </div>

                </div>


                <button
                  type="button"
                  className={
                    critical
                      ? "toggle active"
                      : "toggle"
                  }
                  onClick={() =>
                    setCritical(
                      !critical
                    )
                  }
                  aria-label="Critical"
                >

                  <span />

                </button>

              </div>


              {/* Assessment */}

              <div className="session-field">

                <div className="field-heading">

                  <div>

                    <label>
                      Assign Assessment
                    </label>

                    <span>
                      Assign an assessment to
                      this client
                    </span>

                  </div>

                  <ClipboardList
                    size={17}
                  />

                </div>


                <select
                  className="assessment-select"
                  value={
                    assignedAssessment
                  }
                  onChange={(event) =>
                    setAssignedAssessment(
                      event.target.value
                    )
                  }
                >

                  <option value="">
                    Select assessment
                  </option>

                  {assessments.map(
                    (assessment) => (

                      <option
                        key={
                          assessment.id
                        }
                        value={
                          assessment.id
                        }
                      >
                        {
                          assessment.title
                        }
                      </option>

                    )
                  )}

                </select>

              </div>

            </div>


            {/* Footer */}

            <div className="active-session-footer">

              <button
                className="save-notes-button"
                onClick={
                  saveSessionDetails
                }
                disabled={
                  isSaving
                }
              >

                <Save size={16} />

                {isSaving
                  ? "Saving..."
                  : "Save Notes"}

              </button>


              <button
                className="end-session-button"
                onClick={
                  endSession
                }
                disabled={
                  isSaving
                }
              >

                <Square
                  size={15}
                  fill="currentColor"
                />

                End Session

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================
          NO SHOW CONFIRMATION
      ====================================== */}

      {showNoShowDialog &&
        selectedSession && (

          <div className="modal-overlay">

            <div className="confirmation-dialog">

              <div className="confirmation-icon warning">

                <UserX size={23} />

              </div>

              <h2>
                Mark as No Show?
              </h2>

              <p>
                Are you sure{" "}
                <strong>
                  {
                    selectedSession.clientName
                  }
                </strong>{" "}
                did not attend this session?
              </p>

              <div className="confirmation-actions">

                <button
                  className="secondary-button"
                  onClick={() =>
                    setShowNoShowDialog(
                      false
                    )
                  }
                >
                  Go Back
                </button>

                <button
                  className="warning-button"
                  onClick={
                    confirmNoShow
                  }
                  disabled={
                    isSaving
                  }
                >
                  {isSaving
                    ? "Updating..."
                    : "Mark No Show"}
                </button>

              </div>

            </div>

          </div>

        )}


      {/* =====================================
          CANCEL CONFIRMATION
      ====================================== */}

      {showCancelDialog &&
        selectedSession && (

          <div className="modal-overlay">

            <div className="confirmation-dialog">

              <div className="confirmation-icon danger">

                <XCircle size={23} />

              </div>

              <h2>
                Cancel Session?
              </h2>

              <p>
                Are you sure you want to cancel
                the session with{" "}
                <strong>
                  {
                    selectedSession.clientName
                  }
                </strong>
                ?
              </p>

              <div className="confirmation-actions">

                <button
                  className="secondary-button"
                  onClick={() =>
                    setShowCancelDialog(
                      false
                    )
                  }
                >
                  Go Back
                </button>

                <button
                  className="danger-button"
                  onClick={
                    confirmCancel
                  }
                  disabled={
                    isSaving
                  }
                >
                  {isSaving
                    ? "Cancelling..."
                    : "Cancel Session"}
                </button>

              </div>

            </div>

          </div>

        )}

    </div>
  );
}