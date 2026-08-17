"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft, Info, UserRound, CalendarDays, Clock3, MapPin,  School,} from "lucide-react";
import { getCounsellorAvailability, getSessionDetails, rescheduleSession, slotBooking } from "@/services/client.service";
import './bookSession.css'
import { useRouter, useSearchParams } from "next/navigation";

interface Slot {
  startTime: string;
  endTime: string;
  status: "AVAILABLE" | "BOOKED" | "BUFFER" | "BLOCKED" | "PAST";
  reason: string | null;
}

interface AvailabilityDate {
  date: string;
  slots: Slot[];
}

interface Counsellor {
  name: string;
  school:string;
  location: string;
}

interface AvailabilityResponse {
  sessionDuration: number;
  bufferTime: number;
  maxClientSessionsPerDay: number;
  dates: AvailabilityDate[];
  counsellor: Counsellor;
}
const UserIcon = () => (
    <UserRound size={18} />
  );
  
  const CalendarIcon = () => (
    <CalendarDays size={18} />
  );
  
  const ClockIcon = () => (
    <Clock3 size={18} />
  );
  
  const LocationIcon = () => (
    <MapPin size={18} />
  );

  const SchoolIcon = () => (
    <School size={18} />
  );

export default function CounsellorAvailability() {
  const [availability, setAvailability] =useState<AvailabilityResponse | null>(null);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedSlot, setSelectedSlot] =useState<Slot | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [counsellorId, setCounsellorId] = useState<any>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sessionData, setSessionData] = useState<any>()

  const sessionId = searchParams.get("sessionId")?.trim();  
  const createScheduledStartTime = (
    date: string,
    time: string
  ) => {
    const [timeValue, modifier] = time.split(" ");
  
    let [hours, minutes] = timeValue
      .split(":")
      .map(Number);
  
    if (modifier.toLowerCase() === "pm" && hours !== 12) {
      hours += 12;
    }
  
    if (modifier.toLowerCase() === "am" && hours === 12) {
      hours = 0;
    }
  
    return `${date}T${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:00+05:30`;
  };
  const formatFullDateForDialog = (date: string) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const convertScheduledStartTime = (
    date: string,
    time: string
  ): string => {
    // If time is already an ISO timestamp,
    // return it directly.
    if (time?.includes("T")) {
      return time;
    }
  
    if (!date || !time) {
      throw new Error(
        `Missing date/time: date=${date}, time=${time}`
      );
    }
  
    const parts = time.trim().toLowerCase().split(/\s+/);
  
    const timePart = parts[0];
    const period = parts[1];
  
    if (!timePart || !period) {
      throw new Error(
        `Invalid time format: "${time}". Expected "10:45 am"`
      );
    }
  
    let [hours, minutes] = timePart
      .split(":")
      .map(Number);
  
    if (period === "pm" && hours !== 12) {
      hours += 12;
    }
  
    if (period === "am" && hours === 12) {
      hours = 0;
    }
  
    const [year, month, day] = date
      .split("-")
      .map(Number);
  
    // Convert IST to UTC
    const utcTime = Date.UTC(
      year,
      month - 1,
      day,
      hours,
      minutes
    ) - (5 * 60 + 30) * 60 * 1000;
  
    return new Date(utcTime).toISOString();
  };

  useEffect(() => {
    const initializeCounsellor = async () => {
      try {
        if (!sessionId) {
          const id = sessionStorage.getItem("counsellorId");
  
          setCounsellorId(id);
          return;
        }
  
        const data = await getSessionDetails(sessionId);
  
        setCounsellorId(data.counsellorId);
        setSessionData(data)
      } catch (error) {
        console.error(
          "Failed to get counsellor details:",
          error
        );
      }
    };
  
    initializeCounsellor();
  }, [sessionId]);

    useEffect(() => {
    const fetchAvailability = async () => {
      try {
        setLoading(true);

        const response =
          await getCounsellorAvailability(counsellorId);

        setAvailability(response.data ?? response);
      } catch (error) {
        console.error(
          "Failed to fetch counsellor availability:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    if (counsellorId) {
      fetchAvailability();
    }
  }, [counsellorId]);

  const selectedDate =
    availability?.dates[selectedDateIndex];

  const formatDate = (date: string) => {
    return new Date(`${date}T00:00:00`);
  };

  const getDayName = (date: string) => {
    return formatDate(date).toLocaleDateString(
      "en-IN",
      {
        weekday: "short",
      }
    );
  };

  const getDayNumber = (date: string) => {
    return formatDate(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
      }
    );
  };

  const getMonthName = (date: string) => {
    return formatDate(date).toLocaleDateString(
      "en-IN",
      {
        month: "short",
      }
    );
  };

  const getFullDate = (date: string) => {
    return formatDate(date).toLocaleDateString(
      "en-IN",
      {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  const handleDateChange = (index: number) => {
    setSelectedDateIndex(index);
    setSelectedSlot(null);
  };

  const handleSlotSelect = (slot: Slot) => {
    if (slot.status !== "AVAILABLE") {
      return;
    }

    setSelectedSlot(slot);
    setShowConfirmDialog(true);
  };

  const isSlotDisabled = (slot: Slot) => {
    return slot.status !== "AVAILABLE";
  };

  if (loading) {
    return (
      <div className="availability-loading">
        Loading available slots...
      </div>
    );
  }

  if (!availability || availability.dates.length === 0) {
    return (
      <div className="availability-empty">
        No available dates found.
      </div>
    );
  }

  const handleConfirmBooking = async () => {
    if (!selectedSlot || !selectedDate || !availability) {
      return;
    }
  
    try {
      setBookingLoading(true);
  
      const scheduledStartTime = createScheduledStartTime(
        selectedDate.date,
        selectedSlot.startTime
      );
  
      if (sessionId) {  
        console.log(sessionId, {scheduledStartTime,status:"RESCHEDULED",
          previousScheduledStartTime:convertScheduledStartTime(sessionData.date,sessionData.startTime)})
        await rescheduleSession(sessionId, {scheduledStartTime,status:"RESCHEDULED",previousScheduledStartTime:convertScheduledStartTime(sessionData.date,sessionData.startTime)});
        setShowConfirmDialog(false);
        router.push("/client/home");
        return;
      }
  
      const clientId = sessionStorage.getItem("clientId");
  
      if (!clientId) {
        console.error("Client ID not found");
        return;
      }
  
      const payload = {
        clientId,
        counsellorId,
        scheduledStartTime,
        bookingtype: "ONLINE",
      };
  
      console.log("Booking payload:", payload);
  
      await slotBooking(payload);
  
      setShowConfirmDialog(false);
  
      router.push("/client/home");
    } catch (error:any) {
      console.error(
        sessionId
          ? "Failed to reschedule session:"
          : "Failed to book session:",
          error.response?.data || error
      );
    } finally {
      setBookingLoading(false);
    }
  };
  return (
    <div className="availability-wrapper">
      {/* Header */}
      <div className="availability-header">
        <button
          type="button"
          className="back-button"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h2>Available Slots</h2>
          <p>Select a date and time for your session</p>
        </div>
      </div>

      {/* Date selector */}
      <div className="date-selector-wrapper">
        <button
          type="button"
          className="date-arrow"
          disabled={selectedDateIndex === 0}
          onClick={() =>
            handleDateChange(selectedDateIndex - 1)
          }
        >
          <ChevronLeft size={20} />
        </button>

        <div className="date-selector">
          {availability.dates.map(
            (dateData, index) => (
              <button
                type="button"
                key={dateData.date}
                className={`date-card ${
                  selectedDateIndex === index
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  handleDateChange(index)
                }
              >
                <span className="date-day">
                  {getDayName(dateData.date)}
                </span>

                <span className="date-number">
                  {getDayNumber(dateData.date)}
                </span>

                <span className="date-month">
                  {getMonthName(dateData.date)}
                </span>
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className="date-arrow"
          disabled={
            selectedDateIndex ===
            availability.dates.length - 1
          }
          onClick={() =>
            handleDateChange(selectedDateIndex + 1)
          }
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Selected date */}
      {selectedDate && (
        <>
          <h3 className="selected-date-title">
            {getFullDate(selectedDate.date)}
          </h3>

          {/* Slots */}
          <div className="slots-grid">
            {selectedDate.slots.map(
              (slot, index) => {
                const disabled =
                  isSlotDisabled(slot);

                const selected =
                  selectedSlot?.startTime ===
                    slot.startTime &&
                  selectedSlot?.endTime ===
                    slot.endTime;

                return (
                  <button
                    type="button"
                    key={`${selectedDate.date}-${index}`}
                    disabled={disabled}
                    onClick={() =>
                      handleSlotSelect(slot)
                    }
                    className={`time-slot ${
                      disabled
                        ? "disabled"
                        : ""
                    } ${
                      selected
                        ? "selected"
                        : ""
                    }`}
                  >
                    <span>
                      {slot.startTime}
                    </span>

                    {slot.status !==
                      "AVAILABLE" && (
                      <small>
                        {slot.status ===
                          "BOOKED" &&
                          "Booked"}

                        {slot.status ===
                          "BUFFER" &&
                          "Buffer"}

                        {slot.status ===
                          "BLOCKED" &&
                          "Blocked"}

                        {slot.status ===
                          "PAST" &&
                          "Past"}
                      </small>
                    )}
                  </button>
                );
              }
            )}
          </div>

          {/* Information */}
          <div className="session-info">
            <Info size={18} />

            <span>
              Each session is{" "}
              <strong>
                {availability.sessionDuration}{" "}
                minutes
              </strong>{" "}
              long.
            </span>
          </div>
        </>
      )}

{showConfirmDialog && selectedSlot && selectedDate && (
  <div className="booking-dialog-overlay">
    <div className="booking-dialog">
      {/* Header */}
      <div className="booking-dialog-header">
      <h2>
  {sessionId
    ? "Confirm Reschedule"
    : "Confirm Booking"}
</h2>
        <button
          type="button"
          className="dialog-close"
          onClick={() => setShowConfirmDialog(false)}
        >
          ×
        </button>
      </div>

      {/* Booking Details */}
      <div className="booking-details">

        {/* Counsellor */}
        <div className="booking-detail-row">
          <div className="detail-icon">
            <UserIcon />
          </div>

          <span className="detail-label">
            Counsellor
          </span>

          <span className="detail-separator">
            :
          </span>

          <span className="detail-value">
            {availability.counsellor.name}
          </span>
        </div>

        {/* Date */}
        <div className="booking-detail-row">
          <div className="detail-icon">
            <CalendarIcon />
          </div>

          <span className="detail-label">
            Date
          </span>

          <span className="detail-separator">
            :
          </span>

          <span className="detail-value">
            {formatFullDateForDialog(
              selectedDate.date
            )}
          </span>
        </div>

        {/* Time */}
        <div className="booking-detail-row">
          <div className="detail-icon">
            <ClockIcon />
          </div>

          <span className="detail-label">
            Time
          </span>

          <span className="detail-separator">
            :
          </span>

          <span className="detail-value">
            {selectedSlot.startTime}
          </span>
        </div>

        {/* School */}
<div className="booking-detail-row">
  <div className="detail-icon">
    <SchoolIcon />
  </div>

  <span className="detail-label">
    School
  </span>

  <span className="detail-separator">
    :
  </span>

  <span className="detail-value">
    {availability.counsellor.school}
  </span>
</div>

        {/* Location */}
        <div className="booking-detail-row">
          <div className="detail-icon">
            <LocationIcon />
          </div>

          <span className="detail-label">
            Location
          </span>

          <span className="detail-separator">
            :
          </span>

          <span className="detail-value">
            {availability?.counsellor.location}
          </span>
        </div>
      </div>

      {/* Confirmation Text */}
      <div className="booking-question">
  {sessionId
    ? "Do you want to reschedule your session to this time?"
    : "Do you want to confirm this booking?"}
</div>

      {/* Actions */}
      <div className="booking-dialog-actions">
        <button
          type="button"
          className="booking-cancel-button"
          onClick={() => {
            setShowConfirmDialog(false);
            setSelectedSlot(null);
          }}
        >
          Cancel
        </button>

        <button
  type="button"
  className="booking-confirm-button"
  onClick={handleConfirmBooking}
  disabled={bookingLoading}
>
  {bookingLoading ? (
    <>
      <span className="booking-spinner"></span>
      {sessionId ? "Rescheduling..." : "Booking..."}
    </>
  ) : sessionId ? (
    "Confirm Reschedule"
  ) : (
    "Confirm"
  )}
</button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}