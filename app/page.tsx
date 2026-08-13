"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

export default function Home() {
  const [studentId, setStudentId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!studentId.trim()) {
      return;
    }

    setLoading(true);

    try {
      /*
       * We will connect this to the backend here.
       *
       * Flow:
       * 1. Send studentId to backend
       * 2. Backend checks whether student exists
       * 3. Existing student -> send OTP email
       * 4. New student -> redirect to registration
       */

      console.log("Student ID:", studentId);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-decoration login-decoration-top" />
      <div className="login-decoration login-decoration-bottom" />

      <Card className="login-card">
        <div className="login-content">
          <div className="logo-container">
            <Image
              src="/Safe_Minds_Logo.png"
              alt="Safe Minds"
              width={220}
              height={120}
              priority
              className="safe-minds-logo"
            />
          </div>

          <div className="login-heading">
            <h1>Welcome Back!</h1>

            <p>Sign in to continue to your counselling journey</p>
          </div>

          <div className="student-input-section">
            <label htmlFor="userIdentifier">Email Address or User ID</label>

            <span className="p-input-icon-left student-input-wrapper">
              <i className="pi pi-user" />

              <InputText
                id="userIdentifier"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="Enter your Email Address or User ID"
                className="student-input"
                disabled={loading}
              />
            </span>
          </div>

          <Button
            label={loading ? "Checking..." : "Continue"}
            icon={loading ? "pi pi-spin pi-spinner" : "pi pi-arrow-right"}
            iconPos="right"
            className="continue-button"
            onClick={handleContinue}
            loading={loading}
            disabled={!studentId.trim() || loading}
          />

          <div className="login-info">
            <i className="pi pi-lock" />

            <span>Your account is secure and your information is private.</span>
          </div>
        </div>
      </Card>
    </main>
  );
}