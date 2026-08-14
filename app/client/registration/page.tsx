"use client";

import { useState } from "react";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import "./registration.css";

type ClientType = "student" | "employee";

export default function RegistrationPage() {
  const [clientType, setClientType] = useState<ClientType>("student");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    studentId: "",
    employeeId: "",
    email: "",
    mobile: "",
    department: "",
    school: "",
    designation: "",
    batch: "",
    referredBy: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      type: clientType,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      mobile: formData.mobile,
      department: formData.department,
      referredBy: formData.referredBy,

      ...(clientType === "student"
        ? {
            studentId: formData.studentId,
            school: formData.school,
            batch: formData.batch,
          }
        : {
            employeeId: formData.employeeId,
            designation: formData.designation,
          }),
    };

    console.log("Registration Data:", data);
  };

  return (
    <div className="registration-page">
      <div className="registration-container">

        {/* Student / Employee Toggle */}
        <div className="client-type-switch">
          <button
            type="button"
            className={`client-type-option ${
              clientType === "student" ? "active" : ""
            }`}
            onClick={() => setClientType("student")}
          >
            Student
          </button>

          <button
            type="button"
            className={`client-type-option ${
              clientType === "employee" ? "active" : ""
            }`}
            onClick={() => setClientType("employee")}
          >
            Employee
          </button>
        </div>

        {/* Registration Card */}
        <Card className="registration-card">
          <div className="registration-header">
            <h1>Create Account</h1>
            <p>Register with Safe Minds to continue</p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* First Name / Last Name */}
            <div className="registration-row">
              <div className="registration-field">
                <label htmlFor="firstName">First Name</label>

                <InputText
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) =>
                    handleChange("firstName", e.target.value)
                  }
                  placeholder="Enter first name"
                />
              </div>

              <div className="registration-field">
                <label htmlFor="lastName">Last Name</label>

                <InputText
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) =>
                    handleChange("lastName", e.target.value)
                  }
                  placeholder="Enter last name"
                />
              </div>
            </div>

            {/* Student / Employee ID */}
            <div className="registration-field">
              <label htmlFor="clientId">
                {clientType === "student"
                  ? "Student ID"
                  : "Employee ID"}
              </label>

              <InputText
                id="clientId"
                value={
                  clientType === "student"
                    ? formData.studentId
                    : formData.employeeId
                }
                onChange={(e) =>
                  handleChange(
                    clientType === "student"
                      ? "studentId"
                      : "employeeId",
                    e.target.value
                  )
                }
                placeholder={
                  clientType === "student"
                    ? "Enter student ID"
                    : "Enter employee ID"
                }
              />
            </div>

            {/* Email / Mobile */}
            <div className="registration-row">
              <div className="registration-field">
                <label htmlFor="email">Email</label>

                <InputText
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    handleChange("email", e.target.value)
                  }
                  placeholder="Enter email address"
                />
              </div>

              <div className="registration-field">
                <label htmlFor="mobile">Mobile Number</label>

                <InputText
                  id="mobile"
                  value={formData.mobile}
                  onChange={(e) =>
                    handleChange("mobile", e.target.value)
                  }
                  placeholder="Enter mobile number"
                />
              </div>
            </div>

            {/* Department */}
            <div className="registration-field">
              <label htmlFor="department">Department</label>

              <InputText
                id="department"
                value={formData.department}
                onChange={(e) =>
                  handleChange("department", e.target.value)
                }
                placeholder="Enter department"
              />
            </div>

            {/* Student Fields */}
            {clientType === "student" && (
              <div className="registration-row">
                <div className="registration-field">
                  <label htmlFor="school">School</label>

                  <InputText
                    id="school"
                    value={formData.school}
                    onChange={(e) =>
                      handleChange("school", e.target.value)
                    }
                    placeholder="Enter school"
                  />
                </div>

                <div className="registration-field">
                  <label htmlFor="batch">Batch</label>

                  <InputText
                    id="batch"
                    value={formData.batch}
                    onChange={(e) =>
                      handleChange("batch", e.target.value)
                    }
                    placeholder="Enter batch"
                  />
                </div>
              </div>
            )}

            {/* Employee Fields */}
            {clientType === "employee" && (
              <div className="registration-field">
                <label htmlFor="designation">Designation</label>

                <InputText
                  id="designation"
                  value={formData.designation}
                  onChange={(e) =>
                    handleChange("designation", e.target.value)
                  }
                  placeholder="Enter designation"
                />
              </div>
            )}

            {/* Referred By */}
            <div className="registration-field">
              <label htmlFor="referredBy">Referred By</label>

              <InputText
                id="referredBy"
                value={formData.referredBy}
                onChange={(e) =>
                  handleChange("referredBy", e.target.value)
                }
                placeholder="Enter referral"
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              label="Create Account"
              className="registration-submit"
            />
          </form>
        </Card>

      </div>
    </div>
  );
}