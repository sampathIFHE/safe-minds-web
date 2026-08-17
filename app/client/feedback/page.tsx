"use client";

import { useState } from "react";
import "./feedback.css";

type Session = {
  id: number;
  counsellorName: string;
  counsellorRole: string;
  date: string;
  time: string;
  type: "Online" | "Walk-in";
  hasFeedback: boolean;
};

const sessions: Session[] = [
  {
    id: 1,
    counsellorName: "Dr. Priya Sharma",
    counsellorRole: "Counsellor",
    date: "17 Aug 2026",
    time: "10:00 AM - 10:45 AM",
    type: "Online",
    hasFeedback: false,
  },
  {
    id: 2,
    counsellorName: "Dr. Rahul Kumar",
    counsellorRole: "Senior Counsellor",
    date: "12 Aug 2026",
    time: "02:00 PM - 02:45 PM",
    type: "Walk-in",
    hasFeedback: true,
  },
  {
    id: 3,
    counsellorName: "Ms. Ananya Rao",
    counsellorRole: "Counsellor",
    date: "08 Aug 2026",
    time: "11:00 AM - 11:45 AM",
    type: "Online",
    hasFeedback: false,
  },
];

export default function FeedbackPage() {
  const [selectedRating, setSelectedRating] = useState<{
    [key: number]: number;
  }>({});

  const [feedback, setFeedback] = useState<{
    [key: number]: string;
  }>({});

  const [submitted, setSubmitted] = useState<{
    [key: number]: boolean;
  }>({});

  const handleSubmit = (sessionId: number) => {
    const rating = selectedRating[sessionId];
    const message = feedback[sessionId];

    if (!rating) {
      alert("Please select a rating.");
      return;
    }

    if (!message?.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    console.log("Feedback submitted:", {
      sessionId,
      rating,
      feedback: message,
    });

    setSubmitted((prev) => ({
      ...prev,
      [sessionId]: true,
    }));
  };

  return (
    <main className="feedback-page">
      {/* Header */}
      <div className="feedback-header">
        <div>
          <h1>Session Feedback</h1>
          <p>
            Share your experience and help us improve your counselling
            sessions.
          </p>
        </div>
      </div>

      {/* Info Card */}
      <div className="feedback-info">
        <div className="info-icon">💬</div>

        <div>
          <h3>Your feedback matters</h3>
          <p>
            Your feedback helps us understand your experience and improve the
            quality of counselling services.
          </p>
        </div>
      </div>

      {/* Sessions */}
      <section className="sessions-section">
        <div className="section-heading">
          <h2>Completed Sessions</h2>
          <span>{sessions.length} Sessions</span>
        </div>

        <div className="sessions-list">
          {sessions.map((session) => {
            const isSubmitted =
              session.hasFeedback || submitted[session.id];

            return (
              <div className="feedback-card" key={session.id}>
                {/* Session Header */}
                <div className="card-header">
                  <div className="counsellor-info">
                    <div className="counsellor-avatar">
                      {session.counsellorName.charAt(0)}
                    </div>

                    <div>
                      <h3>{session.counsellorName}</h3>
                      <p>{session.counsellorRole}</p>
                    </div>
                  </div>

                  <span
                    className={`session-type ${
                      session.type === "Online"
                        ? "online"
                        : "walkin"
                    }`}
                  >
                    {session.type}
                  </span>
                </div>

                {/* Session Details */}
                <div className="session-details">
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>

                    <div>
                      <label>Date</label>
                      <p>{session.date}</p>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="detail-icon">🕐</span>

                    <div>
                      <label>Time</label>
                      <p>{session.time}</p>
                    </div>
                  </div>
                </div>

                {/* Feedback */}
                {isSubmitted ? (
                  <div className="submitted-feedback">
                    <div className="submitted-icon">✓</div>

                    <div>
                      <h4>Feedback Submitted</h4>
                      <p>
                        Thank you for sharing your experience with us.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="feedback-form">
                    {/* Rating */}
                    <div className="rating-section">
                      <label>
                        How was your counselling session?
                      </label>

                      <div className="rating-container">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <button
                            key={rating}
                            type="button"
                            className={`star ${
                              selectedRating[session.id] >= rating
                                ? "selected"
                                : ""
                            }`}
                            onClick={() =>
                              setSelectedRating((prev) => ({
                                ...prev,
                                [session.id]: rating,
                              }))
                            }
                          >
                            ★
                          </button>
                        ))}
                      </div>

                      <div className="rating-label">
                        {selectedRating[session.id] === 1 &&
                          "Very Poor"}

                        {selectedRating[session.id] === 2 &&
                          "Poor"}

                        {selectedRating[session.id] === 3 &&
                          "Average"}

                        {selectedRating[session.id] === 4 &&
                          "Good"}

                        {selectedRating[session.id] === 5 &&
                          "Excellent"}
                      </div>
                    </div>

                    {/* Textarea */}
                    <div className="comment-section">
                      <label htmlFor={`feedback-${session.id}`}>
                        Tell us about your experience
                      </label>

                      <textarea
                        id={`feedback-${session.id}`}
                        value={feedback[session.id] || ""}
                        onChange={(e) =>
                          setFeedback((prev) => ({
                            ...prev,
                            [session.id]: e.target.value,
                          }))
                        }
                        placeholder="Share your thoughts about the counselling session..."
                        rows={4}
                        maxLength={500}
                      />

                      <div className="character-count">
                        {(feedback[session.id] || "").length}/500
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="submit-container">
                      <button
                        className="submit-button"
                        onClick={() =>
                          handleSubmit(session.id)
                        }
                      >
                        Submit Feedback
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}