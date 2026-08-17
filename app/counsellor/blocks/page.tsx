"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Plus,
  Trash2,
  X,
  AlertTriangle,
  Ban,
  CalendarOff,
} from "lucide-react";

import "./blocks.css";

type BlockType = "HOURS" | "FULL_DAY";

type BlockStatus = "ACTIVE" | "EXPIRED";

interface CounsellorBlock {
  id: string;
  blockType: BlockType;
  startTime: string;
  endTime: string;
  reason: string;
  status: BlockStatus;
  affectedSessions: number;
}

interface ConflictingSession {
  id: string;
  clientName: string;
  date: string;
  startTime: string;
  endTime: string;
  bookingType: "ONLINE" | "WALK_IN";
}

const initialBlocks: CounsellorBlock[] = [
  {
    id: "block-1",
    blockType: "HOURS",
    startTime: "2026-08-19T10:00:00",
    endTime: "2026-08-19T12:00:00",
    reason: "Personal work",
    status: "ACTIVE",
    affectedSessions: 0,
  },
  {
    id: "block-2",
    blockType: "FULL_DAY",
    startTime: "2026-08-21T00:00:00",
    endTime: "2026-08-21T23:59:59",
    reason: "Leave",
    status: "ACTIVE",
    affectedSessions: 0,
  },
];

const mockConflictingSessions: ConflictingSession[] = [
  {
    id: "session-1",
    clientName: "Arjun Kumar",
    date: "2026-08-20",
    startTime: "10:00 AM",
    endTime: "10:45 AM",
    bookingType: "ONLINE",
  },
  {
    id: "session-2",
    clientName: "Rahul Mehta",
    date: "2026-08-20",
    startTime: "11:00 AM",
    endTime: "11:45 AM",
    bookingType: "WALK_IN",
  },
];

export default function CounsellorBlocks() {
  const [blocks, setBlocks] =
    useState<CounsellorBlock[]>(
      initialBlocks
    );

  const [showBlockModal, setShowBlockModal] =
    useState(false);

  const [showConflictModal, setShowConflictModal] =
    useState(false);

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedBlock, setSelectedBlock] =
    useState<CounsellorBlock | null>(null);

  const [blockType, setBlockType] =
    useState<BlockType>("HOURS");

  const [date, setDate] =
    useState("");

  const [startTime, setStartTime] =
    useState("");

  const [endTime, setEndTime] =
    useState("");

  const [reason, setReason] =
    useState("");

  const [conflictingSessions, setConflictingSessions] =
    useState<ConflictingSession[]>([]);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  /* =========================================
     FORM RESET
  ========================================= */

  const resetForm = () => {
    setBlockType("HOURS");
    setDate("");
    setStartTime("");
    setEndTime("");
    setReason("");
    setError("");
  };

  /* =========================================
     OPEN CREATE MODAL
  ========================================= */

  const openCreateModal = () => {
    resetForm();
    setShowBlockModal(true);
  };

  /* =========================================
     CLOSE CREATE MODAL
  ========================================= */

  const closeCreateModal = () => {
    if (isSubmitting) {
      return;
    }

    setShowBlockModal(false);
    resetForm();
  };

  /* =========================================
     VALIDATE FORM
  ========================================= */

  const validateForm = () => {
    if (!date) {
      setError("Please select a date.");
      return false;
    }

    if (blockType === "HOURS") {
      if (!startTime) {
        setError(
          "Please select the start time."
        );

        return false;
      }

      if (!endTime) {
        setError(
          "Please select the end time."
        );

        return false;
      }

      if (startTime >= endTime) {
        setError(
          "End time must be after start time."
        );

        return false;
      }
    }

    if (!reason.trim()) {
      setError(
        "Please enter a reason for blocking this time."
      );

      return false;
    }

    setError("");

    return true;
  };

  /* =========================================
     CHECK CONFLICTS
     
     Replace this with API call:
     
     GET /counsellor/blocks/conflicts
  ========================================= */

  const checkConflicts = async () => {
    /*
      Example backend request:

      const response = await request(
        `/counsellor/blocks/conflicts?startTime=${startDateTime}&endTime=${endDateTime}`
      );

      return response.data;
    */

    /*
      Temporary mock behavior.

      Remove this when backend API is connected.
    */

    if (
      date === "2026-08-20"
    ) {
      return mockConflictingSessions;
    }

    return [];
  };

  /* =========================================
     CREATE BLOCK
  ========================================= */

  const handleCreateBlock = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const conflicts =
        await checkConflicts();

      if (conflicts.length > 0) {
        setConflictingSessions(
          conflicts
        );

        setShowBlockModal(false);

        setShowConflictModal(true);

        return;
      }

      await createBlock(false);
    } catch (error) {
      console.error(error);

      setError(
        "Unable to check existing sessions."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================
     CREATE BLOCK AFTER DECISION
  ========================================= */

  const createBlock = async (
    cancelSessions: boolean
  ) => {
    setIsSubmitting(true);

    try {
      /*
        Backend API should receive:

        {
          blockType: "HOURS",
          startTime: "...",
          endTime: "...",
          reason: "...",
          cancelConflictingSessions: true
        }
      */

      /*
        Example:

        await request("/counsellor/blocks", {
          method: "POST",
          data: {
            blockType,
            startTime: getStartDateTime(),
            endTime: getEndDateTime(),
            reason,
            cancelConflictingSessions:
              cancelSessions,
          },
        });
      */

      const newBlock: CounsellorBlock = {
        id: `block-${Date.now()}`,
        blockType,
        startTime:
          blockType === "FULL_DAY"
            ? `${date}T00:00:00`
            : `${date}T${startTime}:00`,
        endTime:
          blockType === "FULL_DAY"
            ? `${date}T23:59:59`
            : `${date}T${endTime}:00`,
        reason: reason.trim(),
        status: "ACTIVE",
        affectedSessions:
          cancelSessions
            ? conflictingSessions.length
            : 0,
      };

      setBlocks((current) => [
        newBlock,
        ...current,
      ]);

      setShowConflictModal(false);

      setShowBlockModal(false);

      setConflictingSessions([]);

      resetForm();
    } catch (error) {
      console.error(error);

      setError(
        "Unable to create the block."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================
     DELETE BLOCK
  ========================================= */

  const openDeleteModal = (
    block: CounsellorBlock
  ) => {
    setSelectedBlock(block);

    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (isSubmitting) {
      return;
    }

    setShowDeleteModal(false);

    setSelectedBlock(null);
  };

  const deleteBlock = async () => {
    if (!selectedBlock) {
      return;
    }

    setIsSubmitting(true);

    try {
      /*
        Backend:

        DELETE /counsellor/blocks/:id
      */

      setBlocks((current) =>
        current.filter(
          (item) =>
            item.id !== selectedBlock.id
        )
      );

      closeDeleteModal();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =========================================
     FORMAT DATE
  ========================================= */

  const formatDate = (
    dateString: string
  ) => {
    if (!dateString) {
      return "";
    }

    const date = new Date(
      dateString
    );

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* =========================================
     FORMAT TIME
  ========================================= */

  const formatTime = (
    dateString: string
  ) => {
    if (!dateString) {
      return "";
    }

    const date = new Date(
      dateString
    );

    return date.toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }
    );
  };

  /* =========================================
     SORT BLOCKS
  ========================================= */

  const activeBlocks = useMemo(() => {
    return [...blocks].sort(
      (a, b) =>
        new Date(
          a.startTime
        ).getTime() -
        new Date(
          b.startTime
        ).getTime()
    );
  }, [blocks]);

  return (
    <div className="counsellor-blocks">

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="blocks-header">

        <div>

          <div className="blocks-title-row">

            <div className="blocks-title-icon">
              <CalendarOff size={22} />
            </div>

            <div>

              <h1>
                Blocked Time
              </h1>

              <p>
                Manage the dates and hours when
                you are unavailable for counselling
              </p>

            </div>

          </div>

        </div>


        <button
          type="button"
          className="add-block-button"
          onClick={openCreateModal}
        >
          <Plus size={18} />

          <span>
            Block Time
          </span>
        </button>

      </div>


      {/* =====================================
          INFO
      ====================================== */}

      <div className="block-info">

        <div className="block-info-icon">
          <Clock3 size={19} />
        </div>

        <div>

          <strong>
            Manage your availability
          </strong>

          <p>
            Block specific hours or an entire day
            to prevent new bookings during that
            period.
          </p>

        </div>

      </div>


      {/* =====================================
          BLOCK LIST
      ====================================== */}

      <div className="blocks-card">

        <div className="blocks-card-header">

          <div>

            <h2>
              Your Blocked Time
            </h2>

            <p>
              Dates and hours currently blocked
              from student bookings
            </p>

          </div>

          <span className="block-count">
            {activeBlocks.length} blocks
          </span>

        </div>


        {activeBlocks.length === 0 ? (

          <div className="empty-blocks">

            <div className="empty-icon">
              <CalendarOff size={26} />
            </div>

            <h3>
              No blocked time
            </h3>

            <p>
              You currently have no blocked
              dates or hours.
            </p>

            <button
              type="button"
              onClick={openCreateModal}
            >
              <Plus size={16} />
              Block Time
            </button>

          </div>

        ) : (

          <div className="blocks-list">

            {activeBlocks.map(
              (block) => (

                <div
                  className="block-item"
                  key={block.id}
                >

                  {/* Date */}

                  <div className="block-date">

                    <div className="block-date-icon">
                      {block.blockType ===
                      "FULL_DAY" ? (
                        <CalendarOff
                          size={19}
                        />
                      ) : (
                        <CalendarDays
                          size={19}
                        />
                      )}
                    </div>

                    <div>

                      <strong>
                        {formatDate(
                          block.startTime
                        )}
                      </strong>

                      <span>
                        {block.blockType ===
                        "FULL_DAY"
                          ? "Full Day"
                          : "Specific Hours"}
                      </span>

                    </div>

                  </div>


                  {/* Time */}

                  <div className="block-time">

                    <Clock3 size={16} />

                    {block.blockType ===
                    "FULL_DAY" ? (
                      <span>
                        Entire Day
                      </span>
                    ) : (
                      <span>
                        {formatTime(
                          block.startTime
                        )}
                        {" - "}
                        {formatTime(
                          block.endTime
                        )}
                      </span>
                    )}

                  </div>


                  {/* Reason */}

                  <div className="block-reason">

                    <span>
                      Reason
                    </span>

                    <strong>
                      {block.reason}
                    </strong>

                  </div>


                  {/* Affected */}

                  <div className="block-affected">

                    {block.affectedSessions >
                      0 && (
                      <span>
                        {
                          block.affectedSessions
                        }{" "}
                        session
                        {block.affectedSessions >
                        1
                          ? "s"
                          : ""}{" "}
                        cancelled
                      </span>
                    )}

                  </div>


                  {/* Delete */}

                  <button
                    type="button"
                    className="delete-block-button"
                    onClick={() =>
                      openDeleteModal(
                        block
                      )
                    }
                    title="Remove block"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              )
            )}

          </div>

        )}

      </div>


      {/* =====================================
          CREATE BLOCK MODAL
      ====================================== */}

      {showBlockModal && (

        <div className="modal-overlay">

          <div className="block-modal">

            <div className="modal-header">

              <div>

                <h2>
                  Block Time
                </h2>

                <p>
                  Prevent students from booking
                  during this period.
                </p>

              </div>

              <button
                type="button"
                className="modal-close"
                onClick={
                  closeCreateModal
                }
              >
                <X size={20} />
              </button>

            </div>


            <div className="modal-body">

              {/* Block Type */}

              <div className="form-group">

                <label>
                  Block Type
                </label>

                <div className="block-type-options">

                  <button
                    type="button"
                    className={
                      blockType === "HOURS"
                        ? "block-type-option active"
                        : "block-type-option"
                    }
                    onClick={() =>
                      setBlockType(
                        "HOURS"
                      )
                    }
                  >

                    <Clock3 size={19} />

                    <div>

                      <strong>
                        Specific Hours
                      </strong>

                      <span>
                        Block selected hours
                      </span>

                    </div>

                  </button>


                  <button
                    type="button"
                    className={
                      blockType ===
                      "FULL_DAY"
                        ? "block-type-option active"
                        : "block-type-option"
                    }
                    onClick={() =>
                      setBlockType(
                        "FULL_DAY"
                      )
                    }
                  >

                    <CalendarOff
                      size={19}
                    />

                    <div>

                      <strong>
                        Full Day
                      </strong>

                      <span>
                        Block the entire day
                      </span>

                    </div>

                  </button>

                </div>

              </div>


              {/* Date */}

              <div className="form-group">

                <label>
                  Date
                </label>

                <div className="input-with-icon">

                  <CalendarDays
                    size={17}
                  />

                  <input
                    type="date"
                    value={date}
                    onChange={(event) =>
                      setDate(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>


              {/* Time */}

              {blockType ===
                "HOURS" && (

                <div className="time-input-row">

                  <div className="form-group">

                    <label>
                      Start Time
                    </label>

                    <div className="input-with-icon">

                      <Clock3
                        size={17}
                      />

                      <input
                        type="time"
                        value={startTime}
                        onChange={(event) =>
                          setStartTime(
                            event.target.value
                          )
                        }
                      />

                    </div>

                  </div>


                  <div className="time-separator">
                    -
                  </div>


                  <div className="form-group">

                    <label>
                      End Time
                    </label>

                    <div className="input-with-icon">

                      <Clock3
                        size={17}
                      />

                      <input
                        type="time"
                        value={endTime}
                        onChange={(event) =>
                          setEndTime(
                            event.target.value
                          )
                        }
                      />

                    </div>

                  </div>

                </div>

              )}


              {/* Reason */}

              <div className="form-group">

                <label>
                  Reason
                </label>

                <textarea
                  value={reason}
                  onChange={(event) =>
                    setReason(
                      event.target.value
                    )
                  }
                  placeholder="Enter reason for blocking this time..."
                  rows={3}
                />

              </div>


              {/* Error */}

              {error && (

                <div className="form-error">

                  <AlertTriangle
                    size={16}
                  />

                  <span>
                    {error}
                  </span>

                </div>

              )}

            </div>


            <div className="modal-footer">

              <button
                type="button"
                className="secondary-button"
                onClick={
                  closeCreateModal
                }
                disabled={
                  isSubmitting
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={
                  handleCreateBlock
                }
                disabled={
                  isSubmitting
                }
              >

                {isSubmitting
                  ? "Checking..."
                  : "Block Time"}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================
          CONFLICT MODAL
      ====================================== */}

      {showConflictModal && (

        <div className="modal-overlay">

          <div className="conflict-modal">

            <div className="conflict-icon">
              <AlertTriangle
                size={27}
              />
            </div>


            <h2>
              Existing Sessions Found
            </h2>

            <p className="conflict-description">

              There are{" "}

              <strong>
                {conflictingSessions.length}
              </strong>{" "}

              scheduled session
              {conflictingSessions.length >
              1
                ? "s"
                : ""}{" "}
              during the time you are trying
              to block.

            </p>


            <div className="conflict-warning">

              <AlertTriangle
                size={17}
              />

              <span>
                If you block this time, these
                sessions will need to be cancelled.
              </span>

            </div>


            {/* Conflicting Sessions */}

            <div className="conflicting-sessions">

              {conflictingSessions.map(
                (session) => (

                  <div
                    className="conflict-session"
                    key={session.id}
                  >

                    <div className="conflict-session-main">

                      <strong>
                        {session.clientName}
                      </strong>

                      <span>
                        {session.bookingType ===
                        "ONLINE"
                          ? "Online"
                          : "Walk-in"}
                      </span>

                    </div>


                    <div className="conflict-session-time">

                      <CalendarDays
                        size={14}
                      />

                      <span>
                        {session.date}
                      </span>

                      <Clock3
                        size={14}
                      />

                      <span>
                        {session.startTime}
                        {" - "}
                        {session.endTime}
                      </span>

                    </div>

                  </div>

                )
              )}

            </div>


            <div className="conflict-question">

              <strong>
                Do you want to cancel these
                sessions?
              </strong>

              <span>
                Cancelling the sessions will
                prevent the affected students
                from attending the blocked time.
              </span>

            </div>


            <div className="conflict-actions">

              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setShowConflictModal(
                    false
                  );

                  setShowBlockModal(
                    true
                  );
                }}
              >
                Go Back
              </button>


              <button
                type="button"
                className="danger-button"
                disabled={isSubmitting}
                onClick={() =>
                  createBlock(true)
                }
              >

                <Ban size={17} />

                {isSubmitting
                  ? "Cancelling..."
                  : "Cancel Sessions & Block"}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* =====================================
          DELETE MODAL
      ====================================== */}

      {showDeleteModal &&
        selectedBlock && (

          <div className="modal-overlay">

            <div className="delete-modal">

              <div className="delete-icon">
                <Trash2 size={24} />
              </div>

              <h2>
                Remove Block?
              </h2>

              <p>
                Are you sure you want to remove
                this blocked time?
              </p>

              <div className="delete-details">

                <strong>
                  {formatDate(
                    selectedBlock.startTime
                  )}
                </strong>

                <span>

                  {selectedBlock.blockType ===
                  "FULL_DAY"
                    ? "Entire Day"
                    : `${formatTime(
                        selectedBlock.startTime
                      )} - ${formatTime(
                        selectedBlock.endTime
                      )}`}

                </span>

              </div>


              <div className="delete-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={
                    closeDeleteModal
                  }
                  disabled={
                    isSubmitting
                  }
                >
                  Keep Block
                </button>

                <button
                  type="button"
                  className="danger-button"
                  onClick={
                    deleteBlock
                  }
                  disabled={
                    isSubmitting
                  }
                >
                  {isSubmitting
                    ? "Removing..."
                    : "Remove Block"}
                </button>

              </div>

            </div>

          </div>

        )}

    </div>
  );
}