"use client";

import React, { useState } from "react";
import {
  Plus,
  Eye,
  Edit3,
  Trash2,
  X,
  ChevronLeft,
  Users,
  ClipboardList,
  CheckCircle2,
  Circle,
  Star,
  UserRound,
  FileText,
  Search,
} from "lucide-react";

import "./assessments.css";

/* =========================================================
   TYPES
========================================================= */

type QuestionType =
  | "TEXT"
  | "SINGLE_CHOICE"
  | "MULTIPLE_CHOICE"
  | "RATING";

interface Question {
  id: string;
  question: string;
  type: QuestionType;
  required: boolean;
  options?: string[];
  ratingScale?: number;
}

interface Assessment {
  id: string;
  name: string;
  category: string;
  description: string;
  questions: Question[];
  clientsCount: number;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}

interface Client {
  id: string;
  name: string;
  email: string;
  department: string;
  assessmentStatus: "COMPLETED" | "PENDING";
}

interface ClientAnswer {
  questionId: string;
  answer: string | string[] | number;
}

/* =========================================================
   CREATE QUESTION TYPE
========================================================= */

interface CreateQuestion {
  question: string;
  type: QuestionType;
  options: string[];
  ratingScale: number;
  required: boolean;
}

/* =========================================================
   MOCK DATA
   Replace this with API data later
========================================================= */

const initialAssessments: Assessment[] = [
  {
    id: "assessment-1",
    name: "Initial Mental Health Assessment",
    category: "Initial Assessment",
    description:
      "Basic assessment to understand the client's current mental wellbeing.",
    clientsCount: 24,
    status: "ACTIVE",
    createdAt: "15 Aug 2026",
    questions: [
      {
        id: "q1",
        question:
          "How would you describe your current emotional state?",
        type: "SINGLE_CHOICE",
        required: true,
        options: [
          "Very good",
          "Good",
          "Neutral",
          "Not good",
          "Very difficult",
        ],
      },
      {
        id: "q2",
        question:
          "What areas are currently causing you stress?",
        type: "MULTIPLE_CHOICE",
        required: true,
        options: [
          "Academic",
          "Family",
          "Relationships",
          "Financial",
          "Health",
        ],
      },
      {
        id: "q3",
        question:
          "Please describe any concerns you would like to discuss.",
        type: "TEXT",
        required: false,
      },
      {
        id: "q4",
        question:
          "Rate your current stress level.",
        type: "RATING",
        required: true,
        ratingScale: 5,
      },
    ],
  },
  {
    id: "assessment-2",
    name: "Stress Assessment",
    category: "Stress",
    description:
      "Assessment to understand the client's current stress level.",
    clientsCount: 18,
    status: "ACTIVE",
    createdAt: "12 Aug 2026",
    questions: [
      {
        id: "q5",
        question:
          "How frequently do you feel stressed?",
        type: "SINGLE_CHOICE",
        required: true,
        options: [
          "Never",
          "Rarely",
          "Sometimes",
          "Often",
          "Always",
        ],
      },
      {
        id: "q6",
        question:
          "Rate your overall stress level.",
        type: "RATING",
        required: true,
        ratingScale: 5,
      },
    ],
  },
];

/* =========================================================
   MOCK CLIENTS
========================================================= */

const clients: Client[] = [
  {
    id: "client-1",
    name: "Arjun Kumar",
    email: "arjun.kumar@ibm.com",
    department: "Computer Science",
    assessmentStatus: "COMPLETED",
  },
  {
    id: "client-2",
    name: "Rahul Mehta",
    email: "rahul.mehta@ibm.com",
    department: "Management",
    assessmentStatus: "COMPLETED",
  },
  {
    id: "client-3",
    name: "Sneha Kapoor",
    email: "sneha.kapoor@ibm.com",
    department: "Psychology",
    assessmentStatus: "PENDING",
  },
];

/* =========================================================
   MOCK CLIENT RESPONSES
========================================================= */

const clientResponses: Record<
  string,
  ClientAnswer[]
> = {
  "client-1": [
    {
      questionId: "q1",
      answer: "Neutral",
    },
    {
      questionId: "q2",
      answer: [
        "Academic",
        "Family",
      ],
    },
    {
      questionId: "q3",
      answer:
        "I have been feeling slightly overwhelmed with academic work.",
    },
    {
      questionId: "q4",
      answer: 3,
    },
  ],

  "client-2": [
    {
      questionId: "q1",
      answer: "Not good",
    },
    {
      questionId: "q2",
      answer: [
        "Academic",
        "Relationships",
      ],
    },
    {
      questionId: "q3",
      answer:
        "I have been finding it difficult to manage my workload recently.",
    },
    {
      questionId: "q4",
      answer: 4,
    },
  ],

  "client-3": [],
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Assessments() {
  const [assessments, setAssessments] =
    useState<Assessment[]>(
      initialAssessments
    );

  const [selectedAssessment, setSelectedAssessment] =
    useState<Assessment | null>(null);

  const [activeTab, setActiveTab] =
    useState<"QUESTIONS" | "RESPONSES">(
      "QUESTIONS"
    );

  const [selectedClient, setSelectedClient] =
    useState<Client | null>(null);

  const [showCreateModal, setShowCreateModal] =
    useState(false);

  const [showViewModal, setShowViewModal] =
    useState(false);

  const [search, setSearch] =
    useState("");

  /* =====================================================
     OPEN ASSESSMENT
  ===================================================== */

  const openAssessment = (
    assessment: Assessment
  ) => {
    setSelectedAssessment(assessment);
    setActiveTab("QUESTIONS");
    setSelectedClient(null);
  };

  /* =====================================================
     BACK TO LIST
  ===================================================== */

  const backToAssessments = () => {
    setSelectedAssessment(null);
    setSelectedClient(null);
  };

  /* =====================================================
     FILTER ASSESSMENTS
  ===================================================== */

  const filteredAssessments =
    assessments.filter((assessment) =>
      assessment.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  /* =====================================================
     CREATE ASSESSMENT
  ===================================================== */

  const createAssessment = (
    assessment: Assessment
  ) => {
    setAssessments((previous) => [
      assessment,
      ...previous,
    ]);

    setShowCreateModal(false);
  };

  return (
    <div className="assessments-page">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      {!selectedAssessment && (
        <>
          <div className="assessments-header">

            <div>
              <h1>Assessments</h1>

              <p>
                Create and manage client assessments
                and review their responses.
              </p>
            </div>

            <button
              className="assessment-primary-btn"
              onClick={() =>
                setShowCreateModal(true)
              }
            >
              <Plus size={17} />

              Create Assessment
            </button>

          </div>

          {/* =================================================
              STATS
          ================================================= */}

          <div className="assessment-stats">

            <div className="assessment-stat-card">

              <div className="stat-icon blue">
                <ClipboardList size={20} />
              </div>

              <div>
                <span>Total Assessments</span>
                <strong>
                  {assessments.length}
                </strong>
              </div>

            </div>

            <div className="assessment-stat-card">

              <div className="stat-icon teal">
                <Users size={20} />
              </div>

              <div>
                <span>Total Responses</span>
                <strong>42</strong>
              </div>

            </div>

            <div className="assessment-stat-card">

              <div className="stat-icon green">
                <CheckCircle2 size={20} />
              </div>

              <div>
                <span>Completed</span>
                <strong>38</strong>
              </div>

            </div>

            <div className="assessment-stat-card">

              <div className="stat-icon orange">
                <FileText size={20} />
              </div>

              <div>
                <span>Pending</span>
                <strong>4</strong>
              </div>

            </div>

          </div>

          {/* =================================================
              SEARCH
          ================================================= */}

          <div className="assessment-toolbar">

            <div className="assessment-search">

              <Search size={17} />

              <input
                type="text"
                placeholder="Search assessments..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

          </div>

          {/* =================================================
              ASSESSMENT TABLE
          ================================================= */}

          <div className="assessment-table-card">

            <div className="table-heading">
              <div>
                <h2>All Assessments</h2>

                <p>
                  Manage your assessment forms
                </p>
              </div>
            </div>

            <div className="assessment-table-wrapper">

              <table className="assessment-table">

                <thead>
                  <tr>
                    <th>Assessment</th>
                    <th>Category</th>
                    <th>Questions</th>
                    <th>Clients</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredAssessments.map(
                    (assessment) => (

                      <tr key={assessment.id}>

                        <td>
                          <div className="assessment-name-cell">

                            <div className="assessment-mini-icon">
                              <ClipboardList
                                size={17}
                              />
                            </div>

                            <div>
                              <strong>
                                {
                                  assessment.name
                                }
                              </strong>

                              <span>
                                {
                                  assessment.description
                                }
                              </span>
                            </div>

                          </div>
                        </td>

                        <td>
                          <span className="category-badge">
                            {
                              assessment.category
                            }
                          </span>
                        </td>

                        <td>
                          {
                            assessment.questions
                              .length
                          }
                        </td>

                        <td>
                          <div className="client-count">
                            <Users size={14} />
                            {
                              assessment.clientsCount
                            }
                          </div>
                        </td>

                        <td>

                          <span
                            className={`status-badge ${
                              assessment.status ===
                              "ACTIVE"
                                ? "active"
                                : "inactive"
                            }`}
                          >
                            <span className="status-dot" />

                            {
                              assessment.status
                            }
                          </span>

                        </td>

                        <td>
                          {
                            assessment.createdAt
                          }
                        </td>

                        <td>

                          <div className="table-actions">

                            <button
                              className="icon-action view"
                              title="View"
                              onClick={() =>
                                openAssessment(
                                  assessment
                                )
                              }
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              className="icon-action edit"
                              title="Edit"
                            >
                              <Edit3 size={15} />
                            </button>

                            <button
                              className="icon-action delete"
                              title="Delete"
                            >
                              <Trash2 size={15} />
                            </button>

                          </div>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

              {filteredAssessments.length ===
                0 && (
                <div className="empty-state">
                  <ClipboardList size={35} />

                  <h3>
                    No assessments found
                  </h3>

                  <p>
                    Try changing your search.
                  </p>
                </div>
              )}

            </div>

          </div>
        </>
      )}

      {/* =====================================================
          ASSESSMENT DETAIL
      ===================================================== */}

      {selectedAssessment && (

        <div className="assessment-detail-page">

          {/* BACK */}

          <button
            className="back-assessments-btn"
            onClick={
              backToAssessments
            }
          >
            <ChevronLeft size={18} />

            Back to Assessments
          </button>

          {/* HEADER */}

          <div className="detail-header">

            <div className="detail-title">

              <div className="detail-assessment-icon">
                <ClipboardList size={23} />
              </div>

              <div>

                <div className="detail-title-row">

                  <h1>
                    {
                      selectedAssessment.name
                    }
                  </h1>

                  <span className="status-badge active">
                    <span className="status-dot" />
                    Active
                  </span>

                </div>

                <p>
                  {
                    selectedAssessment.description
                  }
                </p>

              </div>

            </div>

            <div className="detail-summary">

              <div>
                <strong>
                  {
                    selectedAssessment.questions
                      .length
                  }
                </strong>

                <span>Questions</span>
              </div>

              <div>
                <strong>
                  {
                    selectedAssessment.clientsCount
                  }
                </strong>

                <span>Clients</span>
              </div>

            </div>

          </div>

          {/* =================================================
              TABS
          ================================================= */}

          <div className="assessment-tabs">

            <button
              className={
                activeTab === "QUESTIONS"
                  ? "active"
                  : ""
              }
              onClick={() => {
                setActiveTab(
                  "QUESTIONS"
                );
                setSelectedClient(null);
              }}
            >
              <ClipboardList size={17} />

              Questions

              <span>
                {
                  selectedAssessment
                    .questions.length
                }
              </span>
            </button>

            <button
              className={
                activeTab === "RESPONSES"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveTab(
                  "RESPONSES"
                )
              }
            >
              <Users size={17} />

              Client Responses

              <span>
                {
                  clients.length
                }
              </span>
            </button>

          </div>

          {/* =================================================
              QUESTIONS TAB
          ================================================= */}

          {activeTab === "QUESTIONS" && (

            <QuestionsTab
              questions={
                selectedAssessment.questions
              }
            />

          )}

          {/* =================================================
              CLIENT RESPONSES
          ================================================= */}

          {activeTab === "RESPONSES" && (

            <ClientResponsesTab
              assessment={
                selectedAssessment
              }
              selectedClient={
                selectedClient
              }
              setSelectedClient={
                setSelectedClient
              }
            />

          )}

        </div>
      )}

      {/* =====================================================
          CREATE MODAL
      ===================================================== */}

      {showCreateModal && (

        <CreateAssessmentModal
          onClose={() =>
            setShowCreateModal(false)
          }
          onCreate={
            createAssessment
          }
        />

      )}

    </div>
  );
}

/* =========================================================
   QUESTIONS TAB
========================================================= */

interface QuestionsTabProps {
  questions: Question[];
}

function QuestionsTab({
  questions,
}: QuestionsTabProps) {
  return (
    <div className="questions-view">

      <div className="questions-view-header">

        <div>
          <h2>Assessment Questions</h2>

          <p>
            View the questions configured
            for this assessment.
          </p>
        </div>

      </div>

      <div className="questions-list">

        {questions.map(
          (question, index) => (

            <div
              className="question-view-card"
              key={question.id}
            >

              <div className="question-view-number">
                {index + 1}
              </div>

              <div className="question-view-content">

                <div className="question-view-top">

                  <h3>
                    {
                      question.question
                    }
                  </h3>

                  <div className="question-type-container">

                    <span
                      className={`question-type-badge ${question.type.toLowerCase()}`}
                    >
                      {formatQuestionType(
                        question.type
                      )}
                    </span>

                    {question.required && (
                      <span className="required-badge">
                        Required
                      </span>
                    )}

                  </div>

                </div>

                {/* OPTIONS */}

                {(question.type ===
                  "SINGLE_CHOICE" ||
                  question.type ===
                    "MULTIPLE_CHOICE") &&
                  question.options && (

                    <div className="view-options">

                      {question.options.map(
                        (
                          option,
                          optionIndex
                        ) => (

                          <div
                            className="view-option"
                            key={
                              optionIndex
                            }
                          >

                            {question.type ===
                            "SINGLE_CHOICE" ? (
                              <Circle
                                size={16}
                              />
                            ) : (
                              <span className="checkbox-outline" />
                            )}

                            <span>
                              {option}
                            </span>

                          </div>

                        )
                      )}

                    </div>
                  )}

                {/* RATING */}

                {question.type ===
                  "RATING" && (

                  <div className="view-rating">

                    {Array.from({
                      length:
                        question.ratingScale ||
                        5,
                    }).map(
                      (_, index) => (
                        <Star
                          key={index}
                          size={23}
                          className="rating-star"
                          fill="currentColor"
                        />
                      )
                    )}

                    <span>
                      1 -{" "}
                      {question.ratingScale ||
                        5}
                    
                  </span>

                  </div>
                )}

                {/* TEXT */}

                {question.type ===
                  "TEXT" && (

                  <div className="text-answer-preview">
                    Client will provide a
                    written response.
                  </div>

                )}

              </div>

            </div>

          )
        )}

      </div>

    </div>
  );
}

/* =========================================================
   CLIENT RESPONSES TAB
========================================================= */

interface ClientResponsesTabProps {
  assessment: Assessment;
  selectedClient: Client | null;
  setSelectedClient: (
    client: Client | null
  ) => void;
}

function ClientResponsesTab({
  assessment,
  selectedClient,
  setSelectedClient,
}: ClientResponsesTabProps) {
  const responses =
    selectedClient
      ? clientResponses[
          selectedClient.id
        ] || []
      : [];

  return (
    <div className="responses-layout">

      {/* =================================================
          CLIENT LIST
      ================================================= */}

      <div className="clients-panel">

        <div className="clients-panel-header">

          <div>

            <h2>Clients</h2>

            <p>
              Select a client to view
              their responses.
            </p>

          </div>

          <span className="client-total">
            {clients.length}
          </span>

        </div>

        <div className="clients-search">

          <Search size={15} />

          <input
            type="text"
            placeholder="Search clients..."
          />

        </div>

        <div className="clients-list">

          {clients.map(
            (client) => (

              <button
                key={client.id}
                className={`client-list-item ${
                  selectedClient?.id ===
                  client.id
                    ? "selected"
                    : ""
                }`}
                onClick={() =>
                  setSelectedClient(
                    client
                  )
                }
              >

                <div className="client-avatar">
                  {getInitials(
                    client.name
                  )}
                </div>

                <div className="client-list-info">

                  <strong>
                    {client.name}
                  </strong>

                  <span>
                    {client.department}
                  </span>

                </div>

                <div
                  className={`client-status-dot ${
                    client.assessmentStatus ===
                    "COMPLETED"
                      ? "completed"
                      : "pending"
                  }`}
                />

              </button>

            )
          )}

        </div>

      </div>

      {/* =================================================
          RESPONSE CONTENT
      ================================================= */}

      <div className="responses-panel">

        {!selectedClient ? (

          <div className="response-empty">

            <div className="response-empty-icon">
              <UserRound size={28} />
            </div>

            <h3>
              Select a client
            </h3>

            <p>
              Select a client from the
              list to view their
              assessment responses.
            </p>

          </div>

        ) : (

          <div className="selected-client-response">

            {/* CLIENT HEADER */}

            <div className="selected-client-header">

              <div className="selected-client-profile">

                <div className="large-client-avatar">
                  {getInitials(
                    selectedClient.name
                  )}
                </div>

                <div>

                  <h2>
                    {
                      selectedClient.name
                    }
                  </h2>

                  <p>
                    {
                      selectedClient.email
                    }
                  </p>

                  <span>
                    {
                      selectedClient.department
                    }
                  </span>

                </div>

              </div>

              <div>

                <span
                  className={`response-status ${
                    selectedClient.assessmentStatus ===
                    "COMPLETED"
                      ? "completed"
                      : "pending"
                  }`}
                >
                  {selectedClient.assessmentStatus ===
                  "COMPLETED"
                    ? "Assessment Completed"
                    : "Assessment Pending"}
                </span>

              </div>

            </div>

            {/* ANSWERS */}

            {responses.length === 0 ? (

              <div className="no-response">

                <FileText size={30} />

                <h3>
                  No responses yet
                </h3>

                <p>
                  This client has not
                  completed this
                  assessment.
                </p>

              </div>

            ) : (

              <div className="response-question-list">

                {assessment.questions.map(
                  (
                    question,
                    index
                  ) => {

                    const response =
                      responses.find(
                        (item) =>
                          item.questionId ===
                          question.id
                      );

                    return (
                      <div
                        className="response-question-card"
                        key={
                          question.id
                        }
                      >

                        <div className="response-question-number">
                          {index + 1}
                        </div>

                        <div className="response-question-body">

                          <div className="response-question-title">

                            <h3>
                              {
                                question.question
                              }
                            </h3>

                            <span>
                              {
                                formatQuestionType(
                                  question.type
                                )
                              }
                            </span>

                          </div>

                          <div className="client-answer">

                            {response ? (
                              <RenderAnswer
                                question={
                                  question
                                }
                                answer={
                                  response.answer
                                }
                              />
                            ) : (
                              <span className="not-answered">
                                Not answered
                              </span>
                            )}

                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>
            )}

          </div>

        )}

      </div>

    </div>
  );
}

/* =========================================================
   RENDER CLIENT ANSWER
========================================================= */

interface RenderAnswerProps {
  question: Question;
  answer: string | string[] | number;
}

function RenderAnswer({
  question,
  answer,
}: RenderAnswerProps) {
  if (
    question.type ===
    "RATING"
  ) {
    const rating =
      Number(answer);

    return (
      <div className="answer-rating">

        <div className="answer-stars">

          {Array.from({
            length:
              question.ratingScale ||
              5,
          }).map(
            (_, index) => (

              <Star
                key={index}
                size={22}
                className={
                  index < rating
                    ? "star-filled"
                    : "star-empty"
                }
                fill={
                  index < rating
                    ? "currentColor"
                    : "none"
                }
              />

            )
          )}

        </div>

        <strong>
          {rating} /{" "}
          {question.ratingScale ||
            5}
        </strong>

      </div>
    );
  }

  if (
    question.type ===
    "MULTIPLE_CHOICE"
  ) {
    const values =
      Array.isArray(answer)
        ? answer
        : [String(answer)];

    return (
      <div className="multiple-answer">

        {values.map(
          (value, index) => (

            <span
              key={index}
              className="answer-tag"
            >
              {value}
            </span>

          )
        )}

      </div>
    );
  }

  return (
    <div className="text-client-answer">
      {String(answer)}
    </div>
  );
}

/* =========================================================
   CREATE ASSESSMENT MODAL
========================================================= */

interface CreateAssessmentModalProps {
  onClose: () => void;
  onCreate: (
    assessment: Assessment
  ) => void;
}

function CreateAssessmentModal({
  onClose,
  onCreate,
}: CreateAssessmentModalProps) {
  const [assessmentName, setAssessmentName] =
    useState("");

  const [category, setCategory] =
    useState("Initial Assessment");

  const [description, setDescription] =
    useState("");

  const [questions, setQuestions] =
    useState<CreateQuestion[]>([
      {
        question: "",
        type: "TEXT",
        options: [],
        ratingScale: 5,
        required: true,
      },
    ]);

  /* =====================================================
     ADD QUESTION
  ===================================================== */

  const addQuestion = () => {
    setQuestions((previous) => [
      ...previous,
      {
        question: "",
        type: "TEXT",
        options: [],
        ratingScale: 5,
        required: true,
      },
    ]);
  };

  /* =====================================================
     REMOVE QUESTION
  ===================================================== */

  const removeQuestion = (
    index: number
  ) => {
    if (questions.length <= 1) {
      return;
    }

    setQuestions((previous) =>
      previous.filter(
        (_, questionIndex) =>
          questionIndex !== index
      )
    );
  };

  /* =====================================================
     UPDATE QUESTION
  ===================================================== */

  const updateQuestion = (
    index: number,
    value: string
  ) => {
    setQuestions((previous) =>
      previous.map(
        (question, questionIndex) =>
          questionIndex === index
            ? {
                ...question,
                question: value,
              }
            : question
      )
    );
  };

  /* =====================================================
     UPDATE QUESTION TYPE
  ===================================================== */

  const updateQuestionType = (
    index: number,
    type: QuestionType
  ) => {
    setQuestions((previous) =>
      previous.map(
        (question, questionIndex) => {

          if (
            questionIndex !== index
          ) {
            return question;
          }

          if (
            type ===
              "SINGLE_CHOICE" ||
            type ===
              "MULTIPLE_CHOICE"
          ) {
            return {
              ...question,
              type,
              options: [
                "",
                "",
              ],
              ratingScale: 5,
            };
          }

          if (
            type === "RATING"
          ) {
            return {
              ...question,
              type,
              options: [],
              ratingScale: 5,
            };
          }

          return {
            ...question,
            type,
            options: [],
            ratingScale: 5,
          };
        }
      )
    );
  };

  /* =====================================================
     UPDATE REQUIRED
  ===================================================== */

  const updateRequired = (
    index: number,
    value: boolean
  ) => {
    setQuestions((previous) =>
      previous.map(
        (question, questionIndex) =>
          questionIndex === index
            ? {
                ...question,
                required: value,
              }
            : question
      )
    );
  };

  /* =====================================================
     UPDATE OPTION
  ===================================================== */

  const updateOption = (
    questionIndex: number,
    optionIndex: number,
    value: string
  ) => {
    setQuestions((previous) =>
      previous.map(
        (question, qIndex) => {

          if (
            qIndex !==
            questionIndex
          ) {
            return question;
          }

          return {
            ...question,
            options:
              question.options.map(
                (
                  option,
                  oIndex
                ) =>
                  oIndex ===
                  optionIndex
                    ? value
                    : option
              ),
          };
        }
      )
    );
  };

  /* =====================================================
     ADD OPTION
  ===================================================== */

  const addOption = (
    questionIndex: number
  ) => {
    setQuestions((previous) =>
      previous.map(
        (question, index) =>
          index ===
          questionIndex
            ? {
                ...question,
                options: [
                  ...question.options,
                  "",
                ],
              }
            : question
      )
    );
  };

  /* =====================================================
     REMOVE OPTION
  ===================================================== */

  const removeOption = (
    questionIndex: number,
    optionIndex: number
  ) => {
    setQuestions((previous) =>
      previous.map(
        (question, index) => {

          if (
            index !==
            questionIndex
          ) {
            return question;
          }

          if (
            question.options
              .length <= 2
          ) {
            return question;
          }

          return {
            ...question,
            options:
              question.options.filter(
                (_, oIndex) =>
                  oIndex !==
                  optionIndex
              ),
          };
        }
      )
    );
  };

  /* =====================================================
     RATING SCALE
  ===================================================== */

  const updateRatingScale = (
    index: number,
    value: number
  ) => {
    setQuestions((previous) =>
      previous.map(
        (question, qIndex) =>
          qIndex === index
            ? {
                ...question,
                ratingScale: value,
              }
            : question
      )
    );
  };

  /* =====================================================
     VALIDATION
  ===================================================== */

  const validateForm = () => {
    if (
      !assessmentName.trim()
    ) {
      alert(
        "Please enter assessment name."
      );
      return false;
    }

    if (
      !description.trim()
    ) {
      alert(
        "Please enter assessment description."
      );
      return false;
    }

    for (
      let index = 0;
      index < questions.length;
      index++
    ) {
      const question =
        questions[index];

      if (
        !question.question.trim()
      ) {
        alert(
          `Please enter question ${
            index + 1
          }.`
        );
        return false;
      }

      if (
        question.type ===
          "SINGLE_CHOICE" ||
        question.type ===
          "MULTIPLE_CHOICE"
      ) {
        const validOptions =
          question.options.filter(
            (option) =>
              option.trim() !== ""
          );

        if (
          validOptions.length <
          2
        ) {
          alert(
            `Question ${
              index + 1
            } requires at least 2 options.`
          );
          return false;
        }
      }
    }

    return true;
  };

  /* =====================================================
     CREATE
  ===================================================== */

  const handleCreate = () => {
    if (!validateForm()) {
      return;
    }

    const newAssessment: Assessment =
      {
        id:
          `assessment-${Date.now()}`,

        name:
          assessmentName,

        category,

        description,

        clientsCount: 0,

        status: "ACTIVE",

        createdAt:
          new Date().toLocaleDateString(
            "en-IN",
            {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }
          ),

        questions:
          questions.map(
            (
              question,
              index
            ) => ({
              id:
                `question-${Date.now()}-${index}`,

              question:
                question.question,

              type:
                question.type,

              required:
                question.required,

              options:
                question.type ===
                  "SINGLE_CHOICE" ||
                question.type ===
                  "MULTIPLE_CHOICE"
                  ? question.options.filter(
                      (option) =>
                        option.trim() !==
                        ""
                    )
                  : undefined,

              ratingScale:
                question.type ===
                "RATING"
                  ? question.ratingScale
                  : undefined,
            })
          ),
      };

    onCreate(
      newAssessment
    );
  };

  return (
    <div className="modal-overlay">

      <div className="create-assessment-modal">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="create-modal-header">

          <div>
            <h2>
              Create Assessment
            </h2>

            <p>
              Create an assessment and
              add questions.
            </p>
          </div>

          <button
            className="modal-close-btn"
            onClick={onClose}
          >
            <X size={17} />
          </button>

        </div>

        {/* =================================================
            BODY
        ================================================= */}

        <div className="create-modal-body">

          {/* BASIC DETAILS */}

          <div className="form-row">

            <div className="form-group">

              <label>
                Assessment Name
              </label>

              <input
                type="text"
                placeholder="Enter assessment name"
                value={
                  assessmentName
                }
                onChange={(e) =>
                  setAssessmentName(
                    e.target.value
                  )
                }
              />

            </div>

            <div className="form-group">

              <label>
                Category
              </label>

              <select
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
              >
                <option>
                  Initial Assessment
                </option>

                <option>
                  Stress
                </option>

                <option>
                  Anxiety
                </option>

                <option>
                  Depression
                </option>

                <option>
                  General Wellbeing
                </option>

              </select>

            </div>

          </div>

          <div className="form-group">

            <label>
              Description
            </label>

            <textarea
              rows={3}
              placeholder="Enter assessment description"
              value={
                description
              }
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
            />

          </div>

          {/* =================================================
              QUESTIONS HEADER
          ================================================= */}

          <div className="create-questions-heading">

            <div>

              <h3>
                Questions
              </h3>

              <p>
                Add questions for this
                assessment.
              </p>

            </div>

            <button
              className="add-question-btn"
              onClick={
                addQuestion
              }
            >
              <Plus size={13} />
              Add Question
            </button>

          </div>

          {/* =================================================
              QUESTION LIST
          ================================================= */}

          <div className="create-question-list">

            {questions.map(
              (
                question,
                index
              ) => (

                <div
                  className="create-question-card"
                  key={index}
                >

                  {/* QUESTION ROW */}

                  <div className="create-question-row">

                    <div className="question-number">
                      {index + 1}
                    </div>

                    <input
                      className="question-input"
                      type="text"
                      placeholder="Enter question"
                      value={
                        question.question
                      }
                      onChange={(e) =>
                        updateQuestion(
                          index,
                          e.target
                            .value
                        )
                      }
                    />

                    <select
                      className="question-type-select"
                      value={
                        question.type
                      }
                      onChange={(e) =>
                        updateQuestionType(
                          index,
                          e.target
                            .value as QuestionType
                        )
                      }
                    >

                      <option value="TEXT">
                        Text
                      </option>

                      <option value="SINGLE_CHOICE">
                        Single Choice
                      </option>

                      <option value="MULTIPLE_CHOICE">
                        Multiple Choice
                      </option>

                      <option value="RATING">
                        Rating
                      </option>

                    </select>

                    <button
                      className="remove-question-btn"
                      onClick={() =>
                        removeQuestion(
                          index
                        )
                      }
                      disabled={
                        questions.length ===
                        1
                      }
                    >
                      <X size={14} />
                    </button>

                  </div>

                  {/* REQUIRED */}

                  <div className="required-row">

                    <label>

                      <input
                        type="checkbox"
                        checked={
                          question.required
                        }
                        onChange={(e) =>
                          updateRequired(
                            index,
                            e.target
                              .checked
                          )
                        }
                      />

                      <span>
                        Required question
                      </span>

                    </label>

                  </div>

                  {/* =================================================
                      CHOICE OPTIONS
                  ================================================= */}

                  {(question.type ===
                    "SINGLE_CHOICE" ||
                    question.type ===
                      "MULTIPLE_CHOICE") && (

                    <div className="question-extra-box">

                      <div className="extra-box-header">

                        <div>

                          <h4>
                            Answer Options
                          </h4>

                          <p>
                            Add at least
                            two options.
                          </p>

                        </div>

                        <button
                          className="add-option-btn"
                          onClick={() =>
                            addOption(
                              index
                            )
                          }
                        >
                          <Plus
                            size={12}
                          />
                          Add Option
                        </button>

                      </div>

                      <div className="options-list">

                        {question.options.map(
                          (
                            option,
                            optionIndex
                          ) => (

                            <div
                              className="option-row"
                              key={
                                optionIndex
                              }
                            >

                              <span className="option-number">
                                {
                                  optionIndex +
                                  1
                                }
                              </span>

                              <input
                                type="text"
                                placeholder={`Option ${
                                  optionIndex +
                                  1
                                }`}
                                value={
                                  option
                                }
                                onChange={(
                                  e
                                ) =>
                                  updateOption(
                                    index,
                                    optionIndex,
                                    e.target
                                      .value
                                  )
                                }
                              />

                              <button
                                className="remove-option-btn"
                                onClick={() =>
                                  removeOption(
                                    index,
                                    optionIndex
                                  )
                                }
                                disabled={
                                  question
                                    .options
                                    .length <=
                                  2
                                }
                              >
                                <X
                                  size={13}
                                />
                              </button>

                            </div>

                          )
                        )}

                      </div>

                    </div>
                  )}

                  {/* =================================================
                      RATING
                  ================================================= */}

                  {question.type ===
                    "RATING" && (

                    <div className="question-extra-box">

                      <div className="extra-box-header">

                        <div>

                          <h4>
                            Rating Scale
                          </h4>

                          <p>
                            Choose the
                            maximum number
                            of stars.
                          </p>

                        </div>

                        <select
                          className="rating-scale-select"
                          value={
                            question.ratingScale
                          }
                          onChange={(e) =>
                            updateRatingScale(
                              index,
                              Number(
                                e.target
                                  .value
                              )
                            )
                          }
                        >

                          <option value={3}>
                            3 Stars
                          </option>

                          <option value={5}>
                            5 Stars
                          </option>

                          <option value={10}>
                            10 Stars
                          </option>

                        </select>

                      </div>

                      <div className="rating-preview">

                        {Array.from({
                          length:
                            question.ratingScale,
                        }).map(
                          (_, index) => (

                            <Star
                              key={
                                index
                              }
                              size={23}
                              fill="currentColor"
                              className="preview-rating-star"
                            />

                          )
                        )}

                      </div>

                    </div>
                  )}

                </div>

              )
            )}

          </div>

        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="create-modal-footer">

          <button
            className="modal-cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="modal-create-btn"
            onClick={
              handleCreate
            }
          >
            Create Assessment
          </button>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   HELPERS
========================================================= */

function formatQuestionType(
  type: QuestionType
) {
  switch (type) {
    case "SINGLE_CHOICE":
      return "Single Choice";

    case "MULTIPLE_CHOICE":
      return "Multiple Choice";

    case "RATING":
      return "Rating";

    default:
      return "Text";
  }
}

function getInitials(
  name: string
) {
  return name
    .split(" ")
    .map((word) =>
      word.charAt(0)
    )
    .slice(0, 2)
    .join("")
    .toUpperCase();
}