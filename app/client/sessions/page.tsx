"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CalendarDays,
  Clock3,
  UserRound,
  MapPin,
  Video,
  ChevronRight,
  RefreshCw,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

import "./sessions.css";
import { getClientSessions } from "@/services/client.service";

interface Session {
  id: string;
  clientName: string;
  clientId: string;
  counsellorId: string;
  counsellorName: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  actualStartTime?: string | null;
  actualEndTime?: string | null;
  requiresBuffer?: boolean;
  status: string;
  sessionSummary?: string | null;
  sessionNumber?: number;
  notes?: string | null;
  statusReason?: string | null;
  bookingtype?: string;
  previousScheduledStartTime?: string | null;
}

type SessionCategory = "UPCOMING" | "COMPLETED" | "CANCELLED";

export default function ClientSessionsPage() {
  const router = useRouter();
    const searchParams = useSearchParams();
    const clientId:any = searchParams.get("clientId");
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] =
    useState<SessionCategory>("UPCOMING");

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      setLoading(true);

      const response:any = await getClientSessions(clientId);

      console.log("Client sessions:", response);

      setSessions(response || []);
    } catch (error) {
      console.error("Failed to fetch sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    const dateObj = new Date(date);

    return dateObj.toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date: string) => {
    const dateObj = new Date(date);

    return dateObj.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getSessionCategory = (
    session: Session,
  ): SessionCategory => {
    const cancelled =
      session.status === "CANCELLED_BY_CLIENT" ||
      session.status === "CANCELLED_BY_COUNSELLOR";

    if (cancelled) {
      return "CANCELLED";
    }

    if (
      session.status === "COMPLETED" ||
      session.status === "NO_SHOW"
    ) {
      return "COMPLETED";
    }

    return "UPCOMING";
  };

  const filteredSessions = sessions
    .filter(
      (session) =>
        getSessionCategory(session) === activeTab,
    )
    .sort(
      (a, b) =>
        new Date(
          a.scheduledStartTime,
        ).getTime() -
        new Date(
          b.scheduledStartTime,
        ).getTime(),
    );

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "BOOKED":
        return "Confirmed";

      case "RESCHEDULED":
        return "Rescheduled";

      case "ONGOING":
        return "Ongoing";

      case "COMPLETED":
        return "Completed";

      case "NO_SHOW":
        return "No Show";

      case "CANCELLED_BY_CLIENT":
        return "Cancelled by You";

      case "CANCELLED_BY_COUNSELLOR":
        return "Cancelled by Counsellor";

      default:
        return status;
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "BOOKED":
      case "RESCHEDULED":
      case "ONGOING":
        return <CheckCircle2 size={16} />;

      case "COMPLETED":
        return <CheckCircle2 size={16} />;

      case "NO_SHOW":
        return <AlertCircle size={16} />;

      case "CANCELLED_BY_CLIENT":
      case "CANCELLED_BY_COUNSELLOR":
        return <XCircle size={16} />;

      default:
        return <AlertCircle size={16} />;
    }
  };

  /*
   * ---------------------------------------------------------
   * Open session
   * ---------------------------------------------------------
   */
  const handleViewSession = (
    sessionId: string,
  ) => {
    router.push(
      `/client/viewSession?sessionId=${sessionId}`,
    );
  };

  /*
   * ---------------------------------------------------------
   * Loading
   * ---------------------------------------------------------
   */
  if (loading) {
    return (
      <div className="sessions-page">
        <div className="sessions-loading">
          <Loader2
            size={32}
            className="sessions-spinner"
          />

          <p>Loading your sessions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sessions-page">
      <div className="sessions-container">

        {/* Header */}
        <div className="sessions-header">
          <div>

            <h1>My Sessions</h1>

            <p className="sessions-subtitle">
              View and manage your counselling sessions
            </p>
          </div>

          <button
            className="sessions-refresh-button"
            onClick={fetchSessions}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Tabs */}
        <div className="sessions-tabs">

          <button
            className={
              activeTab === "UPCOMING"
                ? "sessions-tab active"
                : "sessions-tab"
            }
            onClick={() =>
              setActiveTab("UPCOMING")
            }
          >
            Upcoming
            <span>
              {
                sessions.filter(
                  (s) =>
                    getSessionCategory(s) ===
                    "UPCOMING",
                ).length
              }
            </span>
          </button>

          <button
            className={
              activeTab === "COMPLETED"
                ? "sessions-tab active"
                : "sessions-tab"
            }
            onClick={() =>
              setActiveTab("COMPLETED")
            }
          >
            Completed
            <span>
              {
                sessions.filter(
                  (s) =>
                    getSessionCategory(s) ===
                    "COMPLETED",
                ).length
              }
            </span>
          </button>

          <button
            className={
              activeTab === "CANCELLED"
                ? "sessions-tab active"
                : "sessions-tab"
            }
            onClick={() =>
              setActiveTab("CANCELLED")
            }
          >
            Cancelled
            <span>
              {
                sessions.filter(
                  (s) =>
                    getSessionCategory(s) ===
                    "CANCELLED",
                ).length
              }
            </span>
          </button>

        </div>

        {/* Sessions */}
        {filteredSessions.length === 0 ? (
          <div className="sessions-empty">

            <div className="sessions-empty-icon">
              <CalendarDays size={30} />
            </div>

            <h2>
              {activeTab === "UPCOMING"
                ? "No upcoming sessions"
                : activeTab === "COMPLETED"
                ? "No completed sessions"
                : "No cancelled sessions"}
            </h2>

            <p>
              {activeTab === "UPCOMING"
                ? "You don't have any upcoming counselling sessions."
                : "Your sessions will appear here."}
            </p>

            {activeTab === "UPCOMING" && (
              <button
                className="book-session-button"
                onClick={() =>
                  router.push(
                    "/client/bookSession",
                  )
                }
              >
                Book a Session
              </button>
            )}

          </div>
        ) : (
          <div className="sessions-list">

            {filteredSessions.map((session) => (
              <div
                key={session.id}
                className="session-item"
                onClick={() =>
                  handleViewSession(
                    session.id,
                  )
                }
              >

                {/* Date */}
                <div className="session-date-box">
                  <CalendarDays size={20} />

                  <span>
                    {formatDate(
                      session.scheduledStartTime,
                    )}
                  </span>
                </div>

                {/* Main information */}
                <div className="session-main">

                  <div className="session-top-row">

                    <h3>
                      Session{" "}
                      {session.sessionNumber
                        ? `#${session.sessionNumber}`
                        : ""}
                    </h3>

                    <div
                      className={`session-status ${session.status.toLowerCase()}`}
                    >
                      {getStatusIcon(
                        session.status,
                      )}

                      {getStatusLabel(
                        session.status,
                      )}
                    </div>

                  </div>

                  <div className="session-info-grid">

                    <div className="session-info">
                      <UserRound size={16} />

                      <span>
                        {session.counsellorName}
                      </span>
                    </div>

                    <div className="session-info">
                      <Clock3 size={16} />

                      <span>
                        {formatTime(
                          session.scheduledStartTime,
                        )}
                        {" - "}
                        {formatTime(
                          session.scheduledEndTime,
                        )}
                      </span>
                    </div>

                  </div>

                  {/* Cancellation reason */}
                  {(session.status ===
                    "CANCELLED_BY_CLIENT" ||
                    session.status ===
                      "CANCELLED_BY_COUNSELLOR") &&
                    session.statusReason && (
                      <div className="session-reason">
                        <strong>
                          Cancellation reason:
                        </strong>

                        <span>
                          {session.statusReason}
                        </span>
                      </div>
                    )}

                </div>

                {/* Arrow */}
                <div className="session-arrow">
                  <ChevronRight size={21} />
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}