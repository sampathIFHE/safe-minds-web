"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  UserRound,
  MapPin,
  School,
  Video,
  XCircle,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";
import "./viewSession.css";
import {
  getSessionDetails,
  cancelSession,
} from "@/services/client.service";

export default function ViewSessionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sessionId = searchParams.get("sessionId");

  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);

  // Cancel dialog
  const [showCancelDialog, setShowCancelDialog] =
    useState(false);

  const [cancelReason, setCancelReason] =
    useState("");

  const [cancelling, setCancelling] =
    useState(false);

    const formatSessionDateTime = (time: string) => {
      const [startTime] = time.split(" - ");
    
      const dateObj = new Date(startTime);
    
      const day = dateObj.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
      });
    
      const month = dateObj.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        month: "short",
      });
    
      const year = dateObj.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
      });
    
      const formattedTime = dateObj.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    
      // Add ordinal suffix: 1st, 2nd, 3rd, 4th...
      const dayNumber = Number(day);
    
      const getOrdinal = (day: number) => {
        if (day >= 11 && day <= 13) {
          return "th";
        }
    
        switch (day % 10) {
          case 1:
            return "st";
          case 2:
            return "nd";
          case 3:
            return "rd";
          default:
            return "th";
        }
      };
    
      return {
        date: `${dayNumber}${getOrdinal(dayNumber)} ${month} ${year}`,
        startTime: formattedTime,
      };
    };

  useEffect(() => {
    if (!sessionId) return;

    const fetchSession = async () => {
      try {
        const data = await getSessionDetails(sessionId);
        const subData = formatSessionDateTime(
          data.startTime
        );
        const temp:any = formatSessionDateTime(
          data.endTime
        );

        data.startTime = subData.startTime;
        data.endTime = temp.startTime
        data.date = subData.date;
        setSession(data);
      } catch (error) {
        console.error(
          "Failed to fetch session:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId]);

  const openCancelDialog = () => {
    setCancelReason("");
    setShowCancelDialog(true);
  };

  const closeCancelDialog = () => {
    if (cancelling) return;

    setShowCancelDialog(false);
    setCancelReason("");
  };

  const handleCancelSession = async () => {
    if (!sessionId) return;

    const statusReason = cancelReason.trim();
    if (!statusReason) {
      return;
    }
    try {
      setCancelling(true);
      await cancelSession(sessionId, {
        role:"CLIENT",
        statusReason
      } );

      setSession((prev: any) => ({
        ...prev,
        status: "CANCELLED_BY_CLIENT",
      }));

      setShowCancelDialog(false);
      setCancelReason("");
      router.push('/client/home')
    } catch (error) {
      console.error(
        "Failed to cancel session:",
        error
      );
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="session-page">
        <div className="session-loading">
          <div className="session-spinner"></div>

          <p>
            Loading session details...
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="session-page">
        <div className="session-empty">

          <h2>
            Session not found
          </h2>

          <button
            className="session-back-button"
            onClick={() =>
              router.push("/client/home")
            }
          >
            <ArrowLeft size={18} />

            Back to Dashboard
          </button>

        </div>
      </div>
    );
  }

  const isCancelled =
    session.status ===
    "CANCELLED_BY_CLIENT";

  return (
    <div className="session-page">

      <div className="session-container">

        {/* Back */}
        <button
          className="session-back-link"
          onClick={() =>
            router.push("/client/home")
          }
        >
          <ArrowLeft size={18} />

          Back to Dashboard
        </button>


        {/* Main Card */}
        <div className="session-card">

          {/* Header */}
          <div className="session-header">

            <div>

              <p className="session-eyebrow">
                SAFE MINDS
              </p>

              <h1>
                Session Details
              </h1>

              <p className="session-subtitle">
                View your counselling session
                information
              </p>

            </div>


            {/* Status */}
            <div
              className={`session-status ${
                session.status?.toLowerCase()
              }`}
            >

              <span className="status-dot"></span>

              {session.status === "BOOKED"
                ? "Confirmed"
                : session.status ===
                  "RESCHEDULED"
                ? "Rescheduled"
                : session.status ===
                  "CANCELLED_BY_CLIENT"
                ? "Cancelled"
                : session.status}

            </div>

          </div>


          <div className="session-divider" />


          {/* Details */}
          <div className="session-details">

            {/* Counsellor */}
            <div className="session-detail">

              <div className="detail-icon">
                <UserRound size={20} />
              </div>

              <div>

                <p className="detail-label">
                  Counsellor
                </p>

                <p className="detail-value">
                  {session.counsellorName}
                </p>

              </div>

            </div>


            {/* Date */}
            <div className="session-detail">

              <div className="detail-icon">
                <CalendarDays size={20} />
              </div>

              <div>

                <p className="detail-label">
                  Date
                </p>

                <p className="detail-value">
                  {session.date}
                </p>

              </div>

            </div>


            {/* Time */}
            <div className="session-detail">

              <div className="detail-icon">
                <Clock3 size={20} />
              </div>

              <div>

                <p className="detail-label">
                  Time
                </p>

                <p className="detail-value">
                  {session.startTime} - {session.endTime}
                </p>

              </div>

            </div>


            {/* Duration */}
            <div className="session-detail">

              <div className="detail-icon">
                <Clock3 size={20} />
              </div>

              <div>

                <p className="detail-label">
                  Duration
                </p>

                <p className="detail-value">
                  {session.duration} minutes
                </p>

              </div>

            </div>


            {/* Session Type */}
            <div className="session-detail">

              <div className="detail-icon">
                <Video size={20} />
              </div>

              <div>

                <p className="detail-label">
                  Session Type
                </p>

                <p className="detail-value">

                  {session.type === "ONLINE"
                    ? "Online"
                    : "Walk-in"}

                </p>

              </div>

            </div>


            {/* Location */}
            <div className="session-detail">

              <div className="detail-icon">
                <MapPin size={20} />
              </div>

              <div>

                <p className="detail-label">
                  Location
                </p>

                <p className="detail-value">
                  {session.location ||
                    "Not specified"}
                </p>

              </div>

            </div>


            {/* School */}
            <div className="session-detail">

              <div className="detail-icon">
                <School size={20} />
              </div>

              <div>

                <p className="detail-label">
                  School
                </p>

                <p className="detail-value">
                  {session.school ||
                    "Not specified"}
                </p>

              </div>

            </div>

          </div>


          {/* Actions */}
          <div className="session-actions">

            {/* Cancel */}
            <button
              type="button"
              className="session-cancel-button"
              disabled={isCancelled}
              onClick={openCancelDialog}
            >

              <XCircle size={18} />

              {isCancelled
                ? "Session Cancelled"
                : "Cancel Session"}

            </button>


            {/* Reschedule */}
            <button
              type="button"
              className="session-reschedule-button"
              disabled={isCancelled}
              onClick={() => {
                router.push(
                  `/client/bookSession?sessionId=${sessionId}`
                );
              }}
            >

              <RefreshCw size={18} />

              Reschedule

            </button>

          </div>

        </div>

      </div>


      {/* =====================================
          CANCEL DIALOG
      ===================================== */}

      {showCancelDialog && (

        <div
          className="cancel-dialog-overlay"
          onClick={closeCancelDialog}
        >

          <div
            className="cancel-dialog"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* Icon */}
            <div className="cancel-dialog-icon">
              <AlertTriangle size={28} />
            </div>


            {/* Title */}
            <h2>
              Cancel Session?
            </h2>


            <p>
              Are you sure you want to cancel
              your counselling session?
            </p>


            {/* Session Information */}
            <div className="cancel-dialog-session">

              <strong>
                {session.counsellorName}
              </strong>

              <span>
                {session.date}
              </span>

              <span>
                {session.startTime} -
                {session.endTime}
              </span>

            </div>


            {/* Reason */}
            <div className="cancel-reason-wrapper">

              <label htmlFor="cancelReason">
                Reason for cancellation
                <span className="required-star">
                  *
                </span>
              </label>


              <textarea
                id="cancelReason"
                value={cancelReason}
                onChange={(event) =>
                  setCancelReason(
                    event.target.value
                  )
                }
                placeholder="Please tell us why you want to cancel this session..."
                rows={4}
                maxLength={500}
                disabled={cancelling}
              />


              <div className="cancel-reason-footer">

                <span>
                  Please provide a reason.
                </span>

                <span>
                  {cancelReason.length}/500
                </span>

              </div>

            </div>


            {/* Warning */}
            <p className="cancel-dialog-warning">

              This action will cancel your
              scheduled session.

            </p>


            {/* Buttons */}
            <div className="cancel-dialog-actions">

              <button
                type="button"
                className="cancel-dialog-close"
                disabled={cancelling}
                onClick={closeCancelDialog}
              >
                Keep Session
              </button>


              <button
                type="button"
                className="cancel-dialog-confirm"
                disabled={
                  cancelling ||
                  !cancelReason.trim()
                }
                onClick={
                  handleCancelSession
                }
              >

                {cancelling ? (

                  <>
                    <span className="cancel-button-spinner"></span>
                    Cancelling...
                  </>

                ) : (

                  <>
                    <XCircle size={18} />
                    Yes, Cancel
                  </>

                )}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}