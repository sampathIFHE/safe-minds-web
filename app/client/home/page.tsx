"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { Avatar } from "primereact/avatar";
import axios from "axios";
import { getUserData, updateSession } from "@/services/client.service";
import "./home.css";

interface ClientData {
  id: string;
  name: string;
  email: string;
}

interface CounsellorData {
  assigned: boolean;
  id?: string;
  name?: string;
}

interface SessionData {
  hasSession?: boolean;
  id?: string;
  status?: string;
  scheduledStartTime?: string;
  scheduledEndTime?: string;
  sessionType?: string;
  actualStartTime?: string;
  actualEndTime?: string;
}

interface ClientDashboardData {
  client: ClientData;
  counsellor: CounsellorData;
  currentSession: SessionData;
  pendingSessionConfirmation: SessionData | null;
  previousSession: SessionData | null;
}

const getTokenPayload = (token: string) => {
  try {
    const payload = token.split(".")[1];

    return JSON.parse(
      atob(
        payload
          .replace(/-/g, "+")
          .replace(/_/g, "/")
      )
    );
  } catch (error) {
    console.error("Failed to decode access token:", error);
    return null;
  }
};

export default function ClientHomePage() {
  const router = useRouter();
  const toast = useRef<Toast>(null);

  const [userData, setUserData] =
    useState<ClientDashboardData | null>(null);

  const [loading, setLoading] = useState(true);

const changeSessionStatus = async () => {
  try {
    const sessionId = userData?.pendingSessionConfirmation?.id;
    if (!sessionId) {
      console.error("Session ID is missing");
      return;
    }
await updateSession(sessionId, {
      status: "COMPLETED",
    }).then(() => {
    toast.current?.show({
      severity: "success",
      summary: "Session Completed", 
    });
    fetchUserData();
})

  } catch (error) {
    console.error("Failed to update session status:", error);
  }
};
 const fetchUserData = async () => {
      try {
        const accessToken =
          sessionStorage.getItem("access_token");

        if (!accessToken) {
          toast.current?.show({
            severity: "error",
            summary: "Authentication Error",
            detail:
              "Your session has expired. Please login again.",
            life: 4000,
          });

          setTimeout(() => {
            router.push("/");
          }, 1500);

          return;
        }

        const payload = getTokenPayload(accessToken);

        if (!payload) {
          toast.current?.show({
            severity: "error",
            summary: "Authentication Error",
            detail:
              "Unable to read your login information.",
            life: 4000,
          });

          sessionStorage.removeItem("access_token");

          setTimeout(() => {
            router.push("/");
          }, 1500);

          return;
        }

        const userId = payload.sub;

        console.log("User ID from token:", userId);

        if (!userId) {
          toast.current?.show({
            severity: "error",
            summary: "Authentication Error",
            detail:
              "User information was not found in your session.",
            life: 4000,
          });

          return;
        }

        const data = await getUserData(userId);
        sessionStorage.setItem("clientId",data.client.id)
        setUserData(data);
      } catch (error) {
        console.error(
          "Failed to fetch client data:",
          error
        );

        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            toast.current?.show({
              severity: "error",
              summary: "Session Expired",
              detail: "Please login again.",
              life: 4000,
            });

            sessionStorage.removeItem("access_token");

            setTimeout(() => {
              router.push("/");
            }, 1500);
          } else if (error.response?.status === 404) {
            toast.current?.show({
              severity: "error",
              summary: "Client Not Found",
              detail:
                error.response?.data?.message ||
                "Client information could not be found.",
              life: 4000,
            });
          } else {
            toast.current?.show({
              severity: "error",
              summary: "Unable to Load",
              detail:
                error.response?.data?.message ||
                "Something went wrong while loading your information.",
              life: 4000,
            });
          }
        } else {
          toast.current?.show({
            severity: "error",
            summary: "Error",
            detail:
              "Something went wrong while loading your dashboard.",
            life: 4000,
          });
        }
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    fetchUserData();
  }, [router]);

  const formatDate = (date?: string) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (date?: string) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (loading) {
    return (
      <main className="client-home-page">
        <Toast ref={toast} />

        <div className="client-loading">
          <i className="pi pi-spin pi-spinner" />
          <p>Loading your dashboard...</p>
        </div>
      </main>
    );
  }

  if (!userData) {
    return (
      <main className="client-home-page">
        <Toast ref={toast} />

        <div className="client-error-state">
          <i className="pi pi-exclamation-circle" />

          <h2>Unable to load your dashboard</h2>

          <p>
            Please try refreshing the page or login again.
          </p>

          <Button
            label="Go to Login"
            icon="pi pi-arrow-right"
            iconPos="right"
            className="primary-button"
            onClick={() => router.push("/")}
          />
        </div>
      </main>
    );
  }

  const {
    client,
    counsellor,
    currentSession,
    pendingSessionConfirmation,
    previousSession,
  } = userData;

  const hasCounsellor =
    counsellor?.assigned === true;

  const hasUpcomingSession =
    currentSession?.hasSession === true;

  const hasPendingConfirmation =
    pendingSessionConfirmation !== null;

  const hasCompletedSession =
    previousSession?.status === "COMPLETED";

  return (
    <main className="client-home-page">
      <Toast ref={toast} />

      <div className="home-decoration home-decoration-top" />
      <div className="home-decoration home-decoration-bottom" />


      {/* Dashboard */}

      <section className="client-main">

        {/* Welcome */}

        <div className="welcome-section">
          <p className="welcome-label">
            Your Safe Space
          </p>

          <h1>
            Good day,{" "}
            {client.name.split(" ")[0]} 👋
          </h1>

          <p className="welcome-description">
            Take a moment for yourself. We&apos;re here
            to support you on your counselling journey.
          </p>
        </div>

        {/* Pending Session */}

        {hasPendingConfirmation ? (
          <Card className="session-card confirmation-card">

            <div className="session-card-header">
              <div className="session-icon warning-icon">
                <i className="pi pi-question-circle" />
              </div>

              <div>
                <span className="card-label">
                  Session Follow-up
                </span>

                <h2>
                  Did your session take place?
                </h2>
              </div>
            </div>

            <p className="confirmation-text">
              Your scheduled session was on{" "}
              <strong>
                {formatDate(
                  pendingSessionConfirmation?.scheduledStartTime
                )}
              </strong>{" "}
              at{" "}
              <strong>
                {formatTime(
                  pendingSessionConfirmation?.scheduledStartTime
                )}
              </strong>
              .
            </p>

            <p className="confirmation-subtext">
              Please let us know whether the session
              was completed.
            </p>

            <div className="session-actions">

              <Button
                label="Yes, Completed"
                icon="pi pi-check"
                className="success-button"
                onClick={() => {
                    changeSessionStatus()
                }}
              />

              <Button
                label="Reschedule"
                icon="pi pi-calendar"
                outlined
                className="reschedule-button"
                onClick={() => {
                  router.push(
                    `/client/bookSession/?sessionId=${pendingSessionConfirmation?.id}`
                  );
                }}
              />

            </div>

          </Card>

        ) : hasUpcomingSession ? (

          /* Upcoming Session */

          <Card className="session-card">

            <div className="session-card-header">
              <div className="session-icon">
                <i className="pi pi-calendar" />
              </div>

              <div>
                <span className="card-label">
                  Your Next Session
                </span>

                <h2>
                  Upcoming Counselling Session
                </h2>
              </div>
            </div>

            <div className="appointment-details">

              <div className="appointment-counsellor">

                <Avatar
                  label={
                    counsellor?.name
                      ?.charAt(0)
                      .toUpperCase() || "C"
                  }
                  shape="circle"
                  className="counsellor-avatar"
                />

                <div>
                  <span>Counsellor</span>

                  <strong>
                    {counsellor?.name ||
                      "Your Counsellor"}
                  </strong>
                </div>

              </div>

              <div className="appointment-info">

                <div>
                  <i className="pi pi-calendar" />

                  <span>
                    {formatDate(
                      currentSession?.scheduledStartTime
                    )}
                  </span>
                </div>

                <div>
                  <i className="pi pi-clock" />

                  <span>
                    {formatTime(
                      currentSession?.scheduledStartTime
                    )}{" "}
                    -{" "}
                    {formatTime(
                      currentSession?.scheduledEndTime
                    )}
                  </span>
                </div>

                <div>
                  <i className="pi pi-video" />

                  <span>
                    {currentSession?.sessionType ===
                    "ONLINE"
                      ? "Booked through online "
                      : "Booked through Walk-in "}
                  </span>
                </div>

              </div>

            </div>

            <div className="session-actions">
              <Button
                label="View Session"
                icon="pi pi-arrow-right"
                iconPos="right"
                className="primary-button"
                onClick={() => {
                  router.push(
                    `/client/viewSession?sessionId=${currentSession.id}`
                  );
                }}
              />
            </div>

          </Card>

        ) : (

          /* No Session */

          <Card className="session-card no-session-card">

            <div className="empty-session-icon">
              <i className="pi pi-calendar-plus" />
            </div>

            <div className="empty-session-content">

              <span className="card-label">
                Your Next Session
              </span>

              <h2>
                {hasCompletedSession
                  ? "Ready for your next session?"
                  : "No upcoming session"}
              </h2>

              <p>
                {hasCompletedSession
                  ? "Continue your counselling journey by booking your next session."
                  : hasCounsellor
                  ? "Book a counselling session with your assigned counsellor."
                  : "Find a counsellor who can support you on your journey."}
              </p>

              <Button
                label={
                  hasCounsellor
                    ? "Book a Session"
                    : "Find a Counsellor"
                }
                icon="pi pi-arrow-right"
                iconPos="right"
                className="primary-button"
                onClick={() => {
                  if (hasCounsellor) {
                    router.push(
                      "/client/bookSession"
                    );
                  } else {
                    router.push(
                      "/client/counsellors"
                    );
                  }
                }}
              />

            </div>

          </Card>
        )}

        {/* Quick Actions */}

        <section className="quick-actions-section">

          <div className="section-heading">
            <h2>Quick Actions</h2>

            <p>
              Everything you need, right at your
              fingertips.
            </p>
          </div>

          <div className="quick-actions-grid">

            {hasCounsellor ? (
              <Card
                className="quick-action-card"
                onClick={() =>
                  router.push(
                    "/client/bookSession"
                  )
                }
              >
                <div className="quick-action-icon">
                  <i className="pi pi-calendar-plus" />
                </div>

                <h3>Book a Session</h3>

                <p>
                  Choose a convenient time with
                  your counsellor.
                </p>

                <i className="pi pi-arrow-right action-arrow" />
              </Card>
            ) : (
              <Card
                className="quick-action-card"
                onClick={() =>
                  router.push(
                    "/client/counsellors"
                  )
                }
              >
                <div className="quick-action-icon">
                  <i className="pi pi-users" />
                </div>

                <h3>Find a Counsellor</h3>

                <p>
                  Find the right counsellor for
                  your needs.
                </p>

                <i className="pi pi-arrow-right action-arrow" />
              </Card>
            )}

            <Card
              className="quick-action-card"
              onClick={() =>
                router.push(`/client/sessions?clientId=${userData.client.id}`)
              }
            >
              <div className="quick-action-icon">
                <i className="pi pi-calendar" />
              </div>

              <h3>My Sessions</h3>

              <p>
                View your upcoming and previous
                sessions.
              </p>

              <i className="pi pi-arrow-right action-arrow" />
            </Card>

            {hasCounsellor && (
              <Card
                className="quick-action-card"
                onClick={() =>
                  router.push(
                    "/student/counsellor"
                  )
                }
              >
                <div className="quick-action-icon">
                  <i className="pi pi-user" />
                </div>

                <h3>My Counsellor</h3>

                <p>
                  View your assigned counsellor.
                </p>

                <i className="pi pi-arrow-right action-arrow" />
              </Card>
            )}

            <Card
              className="quick-action-card"
              onClick={() =>
                router.push("/student/profile")
              }
            >
              <div className="quick-action-icon">
                <i className="pi pi-id-card" />
              </div>

              <h3>My Profile</h3>

              <p>
                Manage your personal information.
              </p>

              <i className="pi pi-arrow-right action-arrow" />
            </Card>

          </div>

        </section>

      </section>
    </main>
  );
}