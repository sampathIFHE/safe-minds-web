"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { checkTheUser, verifyOtp } from "@/services/auth.service";
import { Toast } from 'primereact/toast';
import axios from "axios";
import "./login.css";
import { useRouter } from "next/navigation";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [userOtp, setUserOtp] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const toast = useRef<Toast>(null);
  const router = useRouter();
const handleContinue = async () => {
  const value = identifier.trim();

  if (!value) {
    return;
  }

  // Check domain only if the input looks like an email
  if (value.includes("@")) {
    const email = value.toLowerCase();

    const isValidDomain =
      email.endsWith("@ibsindia.org") ||
      email.endsWith("@ifheindia.org");

    if (!isValidDomain) {
      toast.current?.show({
        severity: "error",
        summary: "Invalid Email",
        detail: "Please use your IBS India or IFHE India email address.",
      });
      return;
    }
  }

  setLoading(true);

  try {
    await checkTheUser(value);
    setShowOtpInput(true);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        toast.current?.show({
          severity: "error",
          summary: "Error",
          detail: "User not found. Please check your email or ID.",
        });
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Error",
          detail:
            error.response?.data?.message ||
            "Something went wrong. Please try again.",
        });
      }
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: "Something went wrong. Please try again.",
      });
    }
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  if (showOtpInput) {
    setTimeout(() => {
      otpRefs.current[0]?.focus();
    }, 100);
  }
}, [showOtpInput]);

const getRoleFromToken = (token: string) => {
  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );

    return payload.role;
  } catch (error) {
    console.error("Unable to decode access token:", error);
    return null;
  }
};

useEffect(() => {
  const accessToken = sessionStorage.getItem("access_token");
  if (accessToken) {
    const role = getRoleFromToken(accessToken);
    switch (role) {
  case "CLIENT":
    router.push("/client/home");
    break;

  case "COUNSELLOR":
    router.push("/counsellor/home");
    break;

  case "ADMIN":
    router.push("/admin/home");
    break;

  default:
    toast.current?.show({
      severity: "error",
      summary: "Login Error",
      detail: "Invalid user role.",
    });
}
  }
},[]);

const OTPSubmit = async () => {
  const otp = userOtp.join("");
  console.log("OTP request:", {
    identifier,
    otp,
  });

  if (otp.length !== 6) {
    toast.current?.show({
      severity: "warn",
      summary: "Invalid OTP",
      detail: "Please enter the 6-digit OTP.",
    });
    return;
  }

  setLoading(true);

  try {
  const response = await verifyOtp(identifier, otp);

console.log("OTP verified:", response);

const accessToken = response.access_token;

if (!accessToken) {
  toast.current?.show({
    severity: "error",
    summary: "Login Error",
    detail: "Access token was not received.",
  });
  return;
}

sessionStorage.setItem("access_token", accessToken);

const role = getRoleFromToken(accessToken);

console.log("Logged-in role:", role);

switch (role) {
  case "CLIENT":
    router.push("/client/home");
    break;

  case "COUNSELLOR":
    router.push("/counsellor/home");
    break;

  case "ADMIN":
    router.push("/admin/home");
    break;

  default:
    toast.current?.show({
      severity: "error",
      summary: "Login Error",
      detail: "Invalid user role.",
    });
}

  } catch (error) {
    console.error("OTP verification failed:", error);

    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        toast.current?.show({
          severity: "error",
          summary: "Invalid OTP",
          detail: "The OTP is incorrect or has expired.",
        });
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Error",
          detail:
            error.response?.data?.message ||
            "Something went wrong. Please try again.",
        });
      }
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: "Something went wrong. Please try again.",
      });
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="login-page">
      <div className="login-decoration login-decoration-top" />
      <div className="login-decoration login-decoration-bottom" />
      <Toast ref={toast} />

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

          {showOtpInput ? (
<div className="student-otp-container">
  {userOtp.map((digit, index) => (
    <InputText
      key={index}
      id={`otp-${index}`}
      ref={(el) => {
        otpRefs.current[index] = el;
      }}
      value={digit}
      onChange={(e) => {
        const value = e.target.value.replace(/\D/g, "").slice(-1);

        const newOtp = [...userOtp];
        newOtp[index] = value;
        setUserOtp(newOtp);

        // Move to next input after entering a digit
        if (value && index < userOtp.length - 1) {
          otpRefs.current[index + 1]?.focus();
        }
      }}
      onKeyDown={(e) => {
        // Move to previous input when Backspace is pressed on an empty field
        if (e.key === "Backspace" && !userOtp[index] && index > 0) {
          otpRefs.current[index - 1]?.focus();
        }
      }}
      maxLength={1}
      className="student-otp-input"
      disabled={loading}
    />
  ))}
</div>
          ) : (
            <div className="student-input-section">
              <label htmlFor="userIdentifier">Email Address or User ID</label>
              <span className="p-input-icon-left student-input-wrapper">
                <i className="pi pi-user" />

                <InputText
                  id="userIdentifier"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter your Email Address or User ID"
                  className="student-input"
                  disabled={loading}
                />
              </span>
            </div>
          )}

          <Button
            label={loading ? "Checking..." : "Continue"}
            icon={loading ? "pi pi-spin pi-spinner" : "pi pi-arrow-right"}
            iconPos="right"
            className="continue-button"
            onClick={() => {showOtpInput ? OTPSubmit() :handleContinue();}}
            loading={loading}
            disabled={!identifier.trim() || loading}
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