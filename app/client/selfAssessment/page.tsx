"use client";

import { useState } from "react";
import "./selfAssessment.css"

type QuestionType =
  | "SINGLE_CHOICE"
  | "MULTIPLE_CHOICE"
  | "TEXT"
  | "SCALE";

type Question = {
  id: number;
  question: string;
  description?: string;
  type: QuestionType;
  required: boolean;
  options?: string[];
};

const questionnaire = {
  title: "Personal Wellness Assessment",
  description:
    "This assessment helps your counsellor better understand your needs and provide personalized support.",
  counsellor: "Dr. Priya Sharma",
  estimatedTime: "5–10 minutes",
};

const questions: Question[] = [
  {
    id: 1,
    question:
      "How have you been feeling emotionally over the past two weeks?",
    description:
      "Choose the option that best describes how you have generally been feeling.",
    type: "SINGLE_CHOICE",
    required: true,
    options: [
      "Very positive",
      "Mostly positive",
      "Neutral",
      "Mostly difficult",
      "Very difficult",
    ],
  },

  {
    id: 2,
    question:
      "Which areas have been affecting you recently?",
    description: "You can select more than one option.",
    type: "MULTIPLE_CHOICE",
    required: true,
    options: [
      "Academic / Work",
      "Relationships",
      "Family",
      "Sleep",
      "Stress",
      "Time management",
      "Self-confidence",
      "Other",
    ],
  },

  {
    id: 3,
    question:
      "How would you rate your current stress level?",
    type: "SCALE",
    required: true,
    options: [
      "1",
      "2",
      "3",
      "4",
      "5",
    ],
  },

  {
    id: 4,
    question:
      "Is there anything specific you would like your counsellor to know before your session?",
    description:
      "You can share anything that you feel may help your counsellor understand your situation better.",
    type: "TEXT",
    required: false,
  },

  {
    id: 5,
    question:
      "What would you most like to achieve through counselling?",
    type: "SINGLE_CHOICE",
    required: true,
    options: [
      "Better understand myself",
      "Manage stress",
      "Improve relationships",
      "Improve academic / work performance",
      "Build confidence",
      "Develop better coping strategies",
      "I am not sure yet",
    ],
  },
];

export default function AssessmentPage() {
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSingleChoice = (
    questionId: number,
    answer: string
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleMultipleChoice = (
    questionId: number,
    option: string
  ) => {
    setAnswers((prev) => {
      const currentAnswers = prev[questionId] || [];

      if (currentAnswers.includes(option)) {
        return {
          ...prev,
          [questionId]: currentAnswers.filter(
            (item: string) => item !== option
          ),
        };
      }

      return {
        ...prev,
        [questionId]: [...currentAnswers, option],
      };
    });
  };

  const handleTextAnswer = (
    questionId: number,
    answer: string
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleScale = (
    questionId: number,
    value: number
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleSubmit = () => {
    const unansweredRequired = questions.some((question) => {
      if (!question.required) return false;

      const answer = answers[question.id];

      if (Array.isArray(answer)) {
        return answer.length === 0;
      }

      return !answer;
    });

    if (unansweredRequired) {
      alert("Please answer all required questions.");
      return;
    }

    console.log("Assessment submitted:", answers);

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="assessment-page">
        <div className="success-card">
          <div className="success-icon">✓</div>

          <h1>Assessment Completed</h1>

          <p>
            Thank you for completing your wellness assessment.
            Your responses have been shared with your counsellor.
          </p>

          <button
            className="primary-button"
            onClick={() => setSubmitted(false)}
          >
            View My Responses
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="assessment-page">

      {/* Page Header */}

      <div className="page-header">

        <div>
          <div className="breadcrumb">
            Client / Wellness Assessment
          </div>

          <h1>Wellness Assessment</h1>

          <p>
            Help us understand you better by answering a few
            questions shared by your counsellor.
          </p>
        </div>

      </div>

      {/* Assessment Intro */}

      <div className="assessment-intro">

        <div className="assessment-icon">
          ✦
        </div>

        <div className="intro-content">

          <h2>{questionnaire.title}</h2>

          <p>
            {questionnaire.description}
          </p>

          <div className="assessment-meta">

            <span>
              👩‍⚕️ {questionnaire.counsellor}
            </span>

            <span>
              ⏱ {questionnaire.estimatedTime}
            </span>

          </div>

        </div>

      </div>

      {/* Privacy Note */}

      <div className="privacy-note">

        <span className="privacy-icon">
          🔒
        </span>

        <div>
          <strong>Your responses are confidential</strong>

          <p>
            Your answers are intended to support your counselling
            experience and will only be accessible to authorized
            counselling staff.
          </p>
        </div>

      </div>

      {/* Questions */}

      <section className="questions-section">

        {questions.map((question, index) => (

          <div
            className="question-card"
            key={question.id}
          >

            <div className="question-number">
              {index + 1}
            </div>

            <div className="question-content">

              <div className="question-title-row">

                <h3>
                  {question.question}
                </h3>

                {question.required && (
                  <span className="required">
                    Required
                  </span>
                )}

              </div>

              {question.description && (
                <p className="question-description">
                  {question.description}
                </p>
              )}

              {/* Single Choice */}

              {question.type === "SINGLE_CHOICE" && (
                <div className="options-list">

                  {question.options?.map((option) => (

                    <label
                      className={`option ${
                        answers[question.id] === option
                          ? "selected"
                          : ""
                      }`}
                      key={option}
                    >

                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        checked={
                          answers[question.id] === option
                        }
                        onChange={() =>
                          handleSingleChoice(
                            question.id,
                            option
                          )
                        }
                      />

                      <span className="custom-radio" />

                      <span className="option-text">
                        {option}
                      </span>

                    </label>

                  ))}

                </div>
              )}

              {/* Multiple Choice */}

              {question.type === "MULTIPLE_CHOICE" && (
                <div className="options-list">

                  {question.options?.map((option) => {

                    const selected =
                      answers[question.id]?.includes(option);

                    return (
                      <label
                        className={`option ${
                          selected ? "selected" : ""
                        }`}
                        key={option}
                      >

                        <input
                          type="checkbox"
                          checked={selected || false}
                          onChange={() =>
                            handleMultipleChoice(
                              question.id,
                              option
                            )
                          }
                        />

                        <span className="custom-checkbox">
                          {selected ? "✓" : ""}
                        </span>

                        <span className="option-text">
                          {option}
                        </span>

                      </label>
                    );

                  })}

                </div>
              )}

              {/* Scale */}

              {question.type === "SCALE" && (

                <div className="scale-container">

                  <div className="scale-options">

                    {question.options?.map((option) => {

                      const value = Number(option);

                      return (
                        <button
                          key={option}
                          type="button"
                          className={`scale-button ${
                            answers[question.id] === value
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            handleScale(
                              question.id,
                              value
                            )
                          }
                        >
                          {option}
                        </button>
                      );

                    })}

                  </div>

                  <div className="scale-labels">
                    <span>Low</span>
                    <span>High</span>
                  </div>

                </div>
              )}

              {/* Text */}

              {question.type === "TEXT" && (

                <textarea
                  className="answer-textarea"
                  placeholder="Write your answer here..."
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    handleTextAnswer(
                      question.id,
                      e.target.value
                    )
                  }
                  rows={5}
                />

              )}

            </div>

          </div>

        ))}

      </section>

      {/* Bottom */}

      <div className="submit-section">

        <p>
          Please review your answers before submitting.
        </p>

        <button
          className="primary-button"
          onClick={handleSubmit}
        >
          Submit Assessment
        </button>

      </div>

    </main>
  );
}