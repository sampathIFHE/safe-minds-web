"use client";

import { useState } from "react";
import {
  Search,
  Users,
  User,
  Building2,
  GraduationCap,
  ArrowRightLeft,
  Check,
  X,
  Clock3,
  Eye,
} from "lucide-react";

import "./clients.css";

type TabType = "CLIENTS" | "REQUESTS";

interface Client {
  id: string;
  name: string;
  studentId: string;
  department: string;
  school: string;
  batch: string;
  email: string;
  sessions: number;
  lastSession: string;
  status: "ACTIVE" | "INACTIVE";
}

interface ChangeRequest {
  id: string;
  clientName: string;
  studentId: string;
  currentCounsellor: string;
  requestedCounsellor: string;
  reason: string;
  requestedDate: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

const initialClients: Client[] = [
  {
    id: "client-001",
    name: "Arjun Kumar",
    studentId: "STU2025001",
    department: "Business Management",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
    email: "arjun.kumar@ibsindia.org",
    sessions: 4,
    lastSession: "14 Aug 2026",
    status: "ACTIVE",
  },
  {
    id: "client-002",
    name: "Sneha Reddy",
    studentId: "STU2025002",
    department: "Marketing",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
    email: "sneha.reddy@ibsindia.org",
    sessions: 3,
    lastSession: "13 Aug 2026",
    status: "ACTIVE",
  },
  {
    id: "client-003",
    name: "Rahul Sharma",
    studentId: "STU2024008",
    department: "Finance",
    school: "IBS Hyderabad",
    batch: "2024 - 2026",
    email: "rahul.sharma@ibsindia.org",
    sessions: 6,
    lastSession: "12 Aug 2026",
    status: "ACTIVE",
  },
  {
    id: "client-004",
    name: "Priya Das",
    studentId: "STU2025015",
    department: "Human Resources",
    school: "IBS Hyderabad",
    batch: "2025 - 2027",
    email: "priya.das@ibsindia.org",
    sessions: 2,
    lastSession: "10 Aug 2026",
    status: "ACTIVE",
  },
  {
    id: "client-005",
    name: "Kiran Rao",
    studentId: "STU2024012",
    department: "Business Management",
    school: "IBS Hyderabad",
    batch: "2024 - 2026",
    email: "kiran.rao@ibsindia.org",
    sessions: 5,
    lastSession: "08 Aug 2026",
    status: "INACTIVE",
  },
];

const initialRequests: ChangeRequest[] = [
  {
    id: "request-001",
    clientName: "Vishal Kumar",
    studentId: "STU2024018",
    currentCounsellor: "Dr. Anjali Rao",
    requestedCounsellor: "Dr. Priya Sharma",
    reason:
      "Requesting counsellor change due to scheduling compatibility.",
    requestedDate: "16 Aug 2026",
    status: "PENDING",
  },
  {
    id: "request-002",
    clientName: "Ananya Singh",
    studentId: "STU2025021",
    currentCounsellor: "Dr. Priya Sharma",
    requestedCounsellor: "Dr. Rahul Mehta",
    reason:
      "Client requires counselling support related to a different area of expertise.",
    requestedDate: "15 Aug 2026",
    status: "PENDING",
  },
  {
    id: "request-003",
    clientName: "Rohit Verma",
    studentId: "STU2024032",
    currentCounsellor: "Dr. Priya Sharma",
    requestedCounsellor: "Dr. Anjali Rao",
    reason:
      "Request raised for better availability.",
    requestedDate: "12 Aug 2026",
    status: "APPROVED",
  },
];

export default function CounsellorClientsPage() {
  const [activeTab, setActiveTab] =
    useState<TabType>("CLIENTS");

  const [clients] = useState<Client[]>(
    initialClients
  );

  const [requests, setRequests] =
    useState<ChangeRequest[]>(
      initialRequests
    );

  const [search, setSearch] = useState("");

  const [selectedClient, setSelectedClient] =
    useState<Client | null>(null);

  const [selectedRequest, setSelectedRequest] =
    useState<ChangeRequest | null>(null);

  const [showChangeDialog, setShowChangeDialog] =
    useState(false);

  const [showRequestDialog, setShowRequestDialog] =
    useState(false);

  const [showRejectDialog, setShowRejectDialog] =
    useState(false);
    const [showCounsellors, setShowCounsellors] =
  useState(false);

const [selectedCounsellor, setSelectedCounsellor] =
  useState("");

  const filteredClients = clients.filter(
    (client) =>
      client.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      client.studentId
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      client.department
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const filteredRequests = requests.filter(
    (request) =>
      request.clientName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      request.studentId
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const handleChangeClient = (
    client: Client
  ) => {
    setSelectedClient(client);
    setShowChangeDialog(true);
  };

  const handleViewRequest = (
    request: ChangeRequest
  ) => {
    setSelectedRequest(request);
    setShowRequestDialog(true);
  };

  const handleApproveRequest = () => {
    if (!selectedRequest) return;

    setRequests((current) =>
      current.map((request) =>
        request.id === selectedRequest.id
          ? {
              ...request,
              status: "APPROVED",
            }
          : request
      )
    );

    setShowRequestDialog(false);
    setSelectedRequest(null);
  };

  const handleRejectRequest = () => {
    if (!selectedRequest) return;

    setRequests((current) =>
      current.map((request) =>
        request.id === selectedRequest.id
          ? {
              ...request,
              status: "REJECTED",
            }
          : request
      )
    );

    setShowRejectDialog(false);
    setShowRequestDialog(false);
    setSelectedRequest(null);
  };

  return (
    <main className="counsellor-clients">

      {/* =================================
          PAGE HEADER
      ================================= */}

      <section className="clients-header">

        <div>
          <span className="page-label">
            CLIENT MANAGEMENT
          </span>

          <h1>
            My Clients
          </h1>

          <p>
            View your assigned clients and manage
            counsellor change requests.
          </p>
        </div>

        <div className="clients-summary">

          <div>
            <strong>
              {clients.length}
            </strong>

            <span>
              Total Clients
            </span>
          </div>

          <div>
            <strong>
              {
                requests.filter(
                  (request) =>
                    request.status ===
                    "PENDING"
                ).length
              }
            </strong>

            <span>
              Pending Requests
            </span>
          </div>

        </div>

      </section>

      {/* =================================
          SUMMARY CARDS
      ================================= */}

      <section className="client-stat-grid">

        <div className="client-stat-card">

          <div className="client-stat-icon blue">
            <Users size={20} />
          </div>

          <div>
            <strong>
              {clients.length}
            </strong>

            <span>
              Assigned Clients
            </span>
          </div>

        </div>

        <div className="client-stat-card">

          <div className="client-stat-icon green">
            <Check size={20} />
          </div>

          <div>
            <strong>
              {
                clients.filter(
                  (client) =>
                    client.status ===
                    "ACTIVE"
                ).length
              }
            </strong>

            <span>
              Active Clients
            </span>
          </div>

        </div>

        <div className="client-stat-card">

          <div className="client-stat-icon orange">
            <Clock3 size={20} />
          </div>

          <div>
            <strong>
              {
                requests.filter(
                  (request) =>
                    request.status ===
                    "PENDING"
                ).length
              }
            </strong>

            <span>
              Change Requests
            </span>
          </div>

        </div>

      </section>

      {/* =================================
          MAIN CARD
      ================================= */}

      <section className="clients-card">

        {/* CARD HEADER */}

        <div className="clients-card-header">

          <div>
            <h2>
              {activeTab === "CLIENTS"
                ? "Assigned Clients"
                : "Counsellor Change Requests"}
            </h2>

            <p>
              {activeTab === "CLIENTS"
                ? "Clients currently assigned to you."
                : "Review client change requests raised by counsellors."}
            </p>
          </div>

          {/* SEARCH */}

          <div className="client-search">

            <Search size={15} />

            <input
              type="text"
              placeholder={
                activeTab === "CLIENTS"
                  ? "Search clients..."
                  : "Search requests..."
              }
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* =================================
            TABS
        ================================= */}

        <div className="client-tabs">

          <button
            className={
              activeTab === "CLIENTS"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("CLIENTS");
              setSearch("");
            }}
          >
            <Users size={15} />

            My Clients

            <span>
              {clients.length}
            </span>
          </button>

          <button
            className={
              activeTab === "REQUESTS"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("REQUESTS");
              setSearch("");
            }}
          >
            <ArrowRightLeft size={15} />

            Change Requests

            {requests.filter(
              (request) =>
                request.status === "PENDING"
            ).length > 0 && (
              <span className="request-count">
                {
                  requests.filter(
                    (request) =>
                      request.status ===
                      "PENDING"
                  ).length
                }
              </span>
            )}

          </button>

        </div>

        {/* =================================
            CLIENTS TAB
        ================================= */}

        {activeTab === "CLIENTS" && (
          <div className="clients-list">

            {filteredClients.length === 0 ? (
              <EmptyState
                title="No clients found"
                description="No clients match your search."
              />
            ) : (
              filteredClients.map(
                (client) => (
                  <div
                    className="client-row"
                    key={client.id}
                  >

                    {/* CLIENT */}

                    <div className="client-main">

                      <div className="client-avatar">
                        {client.name
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>

                        <h3>
                          {client.name}
                        </h3>

                        <span>
                          {client.studentId}
                        </span>

                      </div>

                    </div>

                    {/* DEPARTMENT */}

                    <div className="client-column">

                      <span className="column-label">
                        Department
                      </span>

                      <strong>
                        {client.department}
                      </strong>

                    </div>

                    {/* SESSIONS */}

                    <div className="client-column">

                      <span className="column-label">
                        Sessions
                      </span>

                      <strong>
                        {client.sessions}
                      </strong>

                    </div>

                    {/* LAST SESSION */}

                    <div className="client-column">

                      <span className="column-label">
                        Last Session
                      </span>

                      <strong>
                        {client.lastSession}
                      </strong>

                    </div>

                    {/* STATUS */}

                    <span
                      className={`client-status ${client.status.toLowerCase()}`}
                    >
                      {client.status}
                    </span>

                    {/* ACTIONS */}

                    <div className="client-actions">

                      <button
                        className="client-view-button"
                        onClick={() =>
                          setSelectedClient(
                            client
                          )
                        }
                      >
                        <Eye size={14} />
                        View
                      </button>

                      <button
                        className="client-change-button"
                        onClick={() =>
                          handleChangeClient(
                            client
                          )
                        }
                      >
                        <ArrowRightLeft
                          size={14}
                        />
                        Change
                      </button>

                    </div>

                  </div>
                )
              )
            )}

          </div>
        )}

        {/* =================================
            REQUESTS TAB
        ================================= */}

        {activeTab === "REQUESTS" && (
          <div className="requests-list">

            {filteredRequests.length === 0 ? (
              <EmptyState
                title="No change requests"
                description="There are no counsellor change requests."
              />
            ) : (
              filteredRequests.map(
                (request) => (
                  <div
                    className="request-row"
                    key={request.id}
                  >

                    {/* CLIENT */}

                    <div className="request-client">

                      <div className="request-avatar">
                        {request.clientName
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <h3>
                          {request.clientName}
                        </h3>

                        <span>
                          {request.studentId}
                        </span>
                      </div>

                    </div>

                    {/* COUNSELLOR CHANGE */}

                    <div className="counsellor-change">

                      <div>
                        <span>
                          Current Counsellor
                        </span>

                        <strong>
                          {
                            request.currentCounsellor
                          }
                        </strong>
                      </div>

                      <ArrowRightLeft
                        size={16}
                      />

                      <div>
                        <span>
                          Requested Counsellor
                        </span>

                        <strong>
                          {
                            request.requestedCounsellor
                          }
                        </strong>
                      </div>

                    </div>

                    {/* DATE */}

                    <div className="request-date">

                      <span>
                        Requested
                      </span>

                      <strong>
                        {request.requestedDate}
                      </strong>

                    </div>

                    {/* STATUS */}

                    <span
                      className={`request-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>

                    {/* VIEW */}

                    <button
                      className="request-view-button"
                      onClick={() =>
                        handleViewRequest(
                          request
                        )
                      }
                    >
                      <Eye size={14} />

                      View
                    </button>

                  </div>
                )
              )
            )}

          </div>
        )}

      </section>

      {/* =================================
          CLIENT DETAILS DIALOG
      ================================= */}

      {selectedClient &&
        !showChangeDialog &&
        activeTab === "CLIENTS" && (
          <div
            className="dialog-overlay"
            onClick={() =>
              setSelectedClient(null)
            }
          >

            <div
              className="client-dialog"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <div className="dialog-header">

                <div>
                  <span>
                    CLIENT DETAILS
                  </span>

                  <h2>
                    Client Information
                  </h2>
                </div>

                <button
                  onClick={() =>
                    setSelectedClient(null)
                  }
                >
                  <X size={18} />
                </button>

              </div>

              <div className="dialog-profile">

                <div className="dialog-profile-avatar">
                  {selectedClient.name
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div>
                  <h3>
                    {selectedClient.name}
                  </h3>

                  <p>
                    {selectedClient.studentId}
                  </p>
                </div>

                <span className="client-status active">
                  ACTIVE
                </span>

              </div>

              <div className="dialog-info-grid">

                <div>
                  <span>
                    <Building2 size={13} />
                    Department
                  </span>

                  <strong>
                    {selectedClient.department}
                  </strong>
                </div>

                <div>
                  <span>
                    <GraduationCap size={13} />
                    School
                  </span>

                  <strong>
                    {selectedClient.school}
                  </strong>
                </div>

                <div>
                  <span>
                    Batch
                  </span>

                  <strong>
                    {selectedClient.batch}
                  </strong>
                </div>

                <div>
                  <span>
                    Email
                  </span>

                  <strong>
                    {selectedClient.email}
                  </strong>
                </div>

                <div>
                  <span>
                    Sessions
                  </span>

                  <strong>
                    {selectedClient.sessions}
                  </strong>
                </div>

                <div>
                  <span>
                    Last Session
                  </span>

                  <strong>
                    {selectedClient.lastSession}
                  </strong>
                </div>

              </div>

              <div className="dialog-actions">

                <button
                  className="dialog-close"
                  onClick={() =>
                    setSelectedClient(null)
                  }
                >
                  Close
                </button>

                <button
                  className="dialog-change"
                  onClick={() =>
                    setShowChangeDialog(true)
                  }
                >
                  <ArrowRightLeft size={14} />
                  Request Change
                </button>

              </div>

            </div>

          </div>
        )}

      {/* =================================
          CHANGE CLIENT DIALOG
      ================================= */}

      {showChangeDialog &&
        selectedClient && (
          <div className="dialog-overlay">

            <div className="change-dialog">

              <div className="dialog-header">

                <div>
                  <span>
                    CLIENT CHANGE
                  </span>

                  <h2>
                    Request Client Change
                  </h2>
                </div>

                <button
                  onClick={() => {
                    setShowChangeDialog(false);
                    setSelectedClient(null);
                  }}
                >
                  <X size={18} />
                </button>

              </div>

              <div className="change-client-preview">

                <div className="dialog-profile-avatar">
                  {selectedClient.name
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div>
                  <h3>
                    {selectedClient.name}
                  </h3>

                  <p>
                    {selectedClient.studentId}
                  </p>
                </div>

              </div>

             <div className="form-group">
  <label>Select Counsellor</label>

  <div className="custom-select-wrapper">

    <button
      type="button"
      className={`custom-select ${
        showCounsellors ? "open" : ""
      }`}
      onClick={() =>
        setShowCounsellors(!showCounsellors)
      }
    >
      <span
        className={
          selectedCounsellor
            ? "selected-value"
            : "placeholder"
        }
      >
        {selectedCounsellor ||
          "Select counsellor"}
      </span>

      <span
        className={`select-arrow ${
          showCounsellors ? "rotate" : ""
        }`}
      >
        ↓
      </span>
    </button>

    {showCounsellors && (
      <div className="custom-options">

        {[
          "Dr. Anjali Rao",
          "Dr. Rahul Mehta",
          "Dr. Sneha Kapoor",
        ].map((counsellor) => (
          <button
            type="button"
            key={counsellor}
            className={`custom-option ${
              selectedCounsellor === counsellor
                ? "selected"
                : ""
            }`}
            onClick={() => {
              setSelectedCounsellor(counsellor);
              setShowCounsellors(false);
            }}
          >
            <div className="option-avatar">
              {counsellor.charAt(0)}
            </div>

            <span>
              {counsellor}
            </span>

            {selectedCounsellor ===
              counsellor && (
              <span className="option-check">
                ✓
              </span>
            )}
          </button>
        ))}

      </div>
    )}

  </div>
</div>

              <div className="form-group">

                <label>
                  Reason for Change
                </label>

                <textarea
                  placeholder="Enter reason for requesting this client change..."
                  rows={4}
                />

              </div>

              <div className="dialog-actions">

                <button
                  className="dialog-close"
                  onClick={() => {
                    setShowChangeDialog(false);
                    setSelectedClient(null);
                  }}
                >
                  Cancel
                </button>

                <button
                  className="dialog-change"
                  onClick={() => {
                    console.log(
                      "Change request created"
                    );

                    setShowChangeDialog(false);
                    setSelectedClient(null);
                  }}
                >
                  Submit Request
                </button>

              </div>

            </div>

          </div>
        )}

      {/* =================================
          REQUEST DETAILS DIALOG
      ================================= */}

      {showRequestDialog &&
        selectedRequest && (
          <div
            className="dialog-overlay"
            onClick={() =>
              setShowRequestDialog(false)
            }
          >

            <div
              className="request-dialog"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <div className="dialog-header">

                <div>
                  <span>
                    CHANGE REQUEST
                  </span>

                  <h2>
                    Counsellor Change Request
                  </h2>
                </div>

                <button
                  onClick={() =>
                    setShowRequestDialog(false)
                  }
                >
                  <X size={18} />
                </button>

              </div>

              <div className="dialog-profile">

                <div className="dialog-profile-avatar">
                  {selectedRequest.clientName
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div>
                  <h3>
                    {selectedRequest.clientName}
                  </h3>

                  <p>
                    {selectedRequest.studentId}
                  </p>
                </div>

                <span
                  className={`request-status ${selectedRequest.status.toLowerCase()}`}
                >
                  {selectedRequest.status}
                </span>

              </div>

              <div className="change-flow">

                <div>
                  <span>
                    Current Counsellor
                  </span>

                  <strong>
                    {
                      selectedRequest.currentCounsellor
                    }
                  </strong>
                </div>

                <ArrowRightLeft
                  size={18}
                />

                <div>
                  <span>
                    Requested Counsellor
                  </span>

                  <strong>
                    {
                      selectedRequest.requestedCounsellor
                    }
                  </strong>
                </div>

              </div>

              <div className="request-reason">

                <span>
                  Reason for Change
                </span>

                <p>
                  {selectedRequest.reason}
                </p>

              </div>

              <div className="request-meta">

                <span>
                  Requested Date
                </span>

                <strong>
                  {selectedRequest.requestedDate}
                </strong>

              </div>

              {selectedRequest.status ===
                "PENDING" && (
                <div className="request-actions">

                  <button
                    className="reject-button"
                    onClick={() =>
                      setShowRejectDialog(true)
                    }
                  >
                    <X size={14} />
                    Reject
                  </button>

                  <button
                    className="approve-button"
                    onClick={
                      handleApproveRequest
                    }
                  >
                    <Check size={14} />
                    Approve
                  </button>

                </div>
              )}

            </div>

          </div>
        )}

      {/* =================================
          REJECT CONFIRMATION
      ================================= */}

      {showRejectDialog &&
        selectedRequest && (
          <div className="dialog-overlay">

            <div className="reject-dialog">

              <div className="reject-icon">
                <X size={21} />
              </div>

              <h2>
                Reject Request?
              </h2>

              <p>
                Are you sure you want to reject
                the change request for{" "}
                <strong>
                  {selectedRequest.clientName}
                </strong>
                ?
              </p>

              <div className="dialog-actions">

                <button
                  className="dialog-close"
                  onClick={() =>
                    setShowRejectDialog(false)
                  }
                >
                  Keep Request
                </button>

                <button
                  className="reject-button"
                  onClick={
                    handleRejectRequest
                  }
                >
                  Yes, Reject
                </button>

              </div>

            </div>

          </div>
        )}

    </main>
  );
}

/* =================================
   EMPTY STATE
================================= */

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="empty-state">

      <Users size={30} />

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>

    </div>
  );
}