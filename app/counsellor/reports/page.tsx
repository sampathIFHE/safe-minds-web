"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  Filter,
  TrendingUp,
  XCircle,
} from "lucide-react";

import "./reports.css";

interface ReportDay {
  date: string;
  total: number;
  completed: number;
  cancelledByClient: number;
  cancelledByCounsellor: number;
  rescheduled: number;
  hours: number;
}

interface MonthlyReport {
  month: string;
  bookings: number;
}

const reportData: ReportDay[] = [
  {
    date: "Aug 03",
    total: 5,
    completed: 4,
    cancelledByClient: 1,
    cancelledByCounsellor: 0,
    rescheduled: 0,
    hours: 3,
  },
  {
    date: "Aug 04",
    total: 6,
    completed: 5,
    cancelledByClient: 0,
    cancelledByCounsellor: 0,
    rescheduled: 1,
    hours: 3.75,
  },
  {
    date: "Aug 05",
    total: 4,
    completed: 4,
    cancelledByClient: 0,
    cancelledByCounsellor: 0,
    rescheduled: 0,
    hours: 3,
  },
  {
    date: "Aug 06",
    total: 5,
    completed: 3,
    cancelledByClient: 1,
    cancelledByCounsellor: 1,
    rescheduled: 0,
    hours: 2.25,
  },
  {
    date: "Aug 07",
    total: 7,
    completed: 6,
    cancelledByClient: 0,
    cancelledByCounsellor: 0,
    rescheduled: 1,
    hours: 4.5,
  },
  {
    date: "Aug 10",
    total: 5,
    completed: 4,
    cancelledByClient: 0,
    cancelledByCounsellor: 1,
    rescheduled: 0,
    hours: 3,
  },
  {
    date: "Aug 11",
    total: 6,
    completed: 5,
    cancelledByClient: 1,
    cancelledByCounsellor: 0,
    rescheduled: 0,
    hours: 3.75,
  },
  {
    date: "Aug 12",
    total: 5,
    completed: 4,
    cancelledByClient: 0,
    cancelledByCounsellor: 0,
    rescheduled: 1,
    hours: 3,
  },
  {
    date: "Aug 13",
    total: 6,
    completed: 5,
    cancelledByClient: 0,
    cancelledByCounsellor: 1,
    rescheduled: 0,
    hours: 3.75,
  },
  {
    date: "Aug 14",
    total: 7,
    completed: 6,
    cancelledByClient: 1,
    cancelledByCounsellor: 0,
    rescheduled: 0,
    hours: 4.5,
  },
];

const monthlyData: MonthlyReport[] = [
  {
    month: "Mar",
    bookings: 48,
  },
  {
    month: "Apr",
    bookings: 56,
  },
  {
    month: "May",
    bookings: 61,
  },
  {
    month: "Jun",
    bookings: 67,
  },
  {
    month: "Jul",
    bookings: 72,
  },
  {
    month: "Aug",
    bookings: 57,
  },
];

export default function CounsellorReports() {
  const [dateRange, setDateRange] =
    useState("THIS_MONTH");

  const [bookingType, setBookingType] =
    useState("ALL");

  const [status, setStatus] =
    useState("ALL");

  const summary = useMemo(() => {
    const total = reportData.reduce(
      (sum, item) => sum + item.total,
      0
    );

    const completed = reportData.reduce(
      (sum, item) => sum + item.completed,
      0
    );

    const cancelledByClient = reportData.reduce(
      (sum, item) =>
        sum + item.cancelledByClient,
      0
    );

    const cancelledByCounsellor =
      reportData.reduce(
        (sum, item) =>
          sum + item.cancelledByCounsellor,
        0
      );

    const rescheduled = reportData.reduce(
      (sum, item) => sum + item.rescheduled,
      0
    );

    const hours = reportData.reduce(
      (sum, item) => sum + item.hours,
      0
    );

    const completionRate =
      total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    return {
      total,
      completed,
      cancelledByClient,
      cancelledByCounsellor,
      rescheduled,
      hours,
      completionRate,
    };
  }, []);

  const maxBookings = Math.max(
    ...monthlyData.map(
      (item) => item.bookings
    )
  );

  return (
    <div className="counsellor-reports">

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="reports-header">

        <div className="reports-title-row">

          <div className="reports-title-icon">
            <TrendingUp size={22} />
          </div>

          <div>
            <h1>Counselling Reports</h1>

            <p>
              Track your counselling bookings
              and performance
            </p>
          </div>

        </div>

        <button
          type="button"
          className="export-button"
        >
          <Download size={17} />

          <span>
            Export Report
          </span>
        </button>

      </div>


      {/* =====================================
          FILTERS
      ====================================== */}

      <div className="reports-filter-card">

        <div className="filter-heading">

          <Filter size={18} />

          <span>
            Report Filters
          </span>

        </div>


        <div className="filters">

          {/* Date Range */}

          <div className="filter-group">

            <label>
              Date Range
            </label>

            <div className="select-wrapper">

              <CalendarDays size={16} />

              <select
                value={dateRange}
                onChange={(event) =>
                  setDateRange(
                    event.target.value
                  )
                }
              >
                <option value="THIS_MONTH">
                  This Month
                </option>

                <option value="LAST_MONTH">
                  Last Month
                </option>

                <option value="LAST_3_MONTHS">
                  Last 3 Months
                </option>

                <option value="THIS_YEAR">
                  This Year
                </option>

                <option value="CUSTOM">
                  Custom Range
                </option>
              </select>

            </div>

          </div>


          {/* Booking Type */}

          <div className="filter-group">

            <label>
              Booking Type
            </label>

            <select
              value={bookingType}
              onChange={(event) =>
                setBookingType(
                  event.target.value
                )
              }
            >
              <option value="ALL">
                All Booking Types
              </option>

              <option value="ONLINE">
                Online
              </option>

              <option value="WALK_IN">
                Walk-in
              </option>
            </select>

          </div>


          {/* Status */}

          <div className="filter-group">

            <label>
              Status
            </label>

            <select
              value={status}
              onChange={(event) =>
                setStatus(
                  event.target.value
                )
              }
            >
              <option value="ALL">
                All Status
              </option>

              <option value="COMPLETED">
                Completed
              </option>

              <option value="CANCELLED_BY_CLIENT">
                Cancelled by Client
              </option>

              <option value="RESCHEDULED">
                Rescheduled
              </option>

              <option value="CANCELLED_BY_COUNSELLOR">
                Cancelled by Counsellor
              </option>
            </select>

          </div>

        </div>

      </div>


      {/* =====================================
          SUMMARY CARDS
      ====================================== */}

      <div className="summary-grid">


        {/* Total */}

        <div className="summary-card">

          <div className="summary-icon blue">
            <CalendarDays size={21} />
          </div>

          <div className="summary-content">

            <span>
              Total Bookings
            </span>

            <strong>
              {summary.total}
            </strong>

            <small>
              Selected period
            </small>

          </div>

        </div>


        {/* Completed */}

        <div className="summary-card">

          <div className="summary-icon green">
            <CheckCircle2 size={21} />
          </div>

          <div className="summary-content">

            <span>
              Completed
            </span>

            <strong>
              {summary.completed}
            </strong>

            <small className="success-text">
              {summary.completionRate}%
              completion rate
            </small>

          </div>

        </div>


        {/* Cancelled By Client */}

        <div className="summary-card">

          <div className="summary-icon orange">
            <XCircle size={21} />
          </div>

          <div className="summary-content">

            <span>
              Cancelled by Client
            </span>

            <strong>
              {summary.cancelledByClient}
            </strong>

            <small>
              Client cancellations
            </small>

          </div>

        </div>


        {/* Rescheduled */}

        <div className="summary-card">

          <div className="summary-icon purple">
            <Clock3 size={21} />
          </div>

          <div className="summary-content">

            <span>
              Rescheduled
            </span>

            <strong>
              {summary.rescheduled}
            </strong>

            <small>
              Rescheduled bookings
            </small>

          </div>

        </div>


        {/* Cancelled By Counsellor */}

        <div className="summary-card">

          <div className="summary-icon red">
            <XCircle size={21} />
          </div>

          <div className="summary-content">

            <span>
              Cancelled by Counsellor
            </span>

            <strong>
              {summary.cancelledByCounsellor}
            </strong>

            <small>
              Counsellor cancellations
            </small>

          </div>

        </div>


        {/* Hours */}

        <div className="summary-card">

          <div className="summary-icon teal">
            <Clock3 size={21} />
          </div>

          <div className="summary-content">

            <span>
              Counselling Hours
            </span>

            <strong>
              {summary.hours.toFixed(1)}
            </strong>

            <small>
              Completed bookings
            </small>

          </div>

        </div>

      </div>


      {/* =====================================
          CHARTS
      ====================================== */}

      <div className="reports-charts">


        {/* Daily Booking Overview */}

        <div className="report-card">

          <div className="card-header">

            <div>

              <h2>
                Booking Overview
              </h2>

              <p>
                Daily counselling booking activity
              </p>

            </div>

            <span className="card-period">
              August 2026
            </span>

          </div>


          <div className="status-chart">

            {reportData.map(
              (item) => (
                <div
                  className="status-bar-wrapper"
                  key={item.date}
                >

                  <div className="status-bars">

                    <div
                      className="bar completed"
                      style={{
                        height:
                          `${Math.max(
                            item.completed * 22,
                            4
                          )}px`,
                      }}
                      title={
                        `Completed: ${item.completed}`
                      }
                    />

                    <div
                      className="bar cancelled-client"
                      style={{
                        height:
                          `${Math.max(
                            item.cancelledByClient *
                              22,
                            item.cancelledByClient
                              ? 4
                              : 0
                          )}px`,
                      }}
                      title={
                        `Cancelled by Client: ${
                          item.cancelledByClient
                        }`
                      }
                    />

                    <div
                      className="bar rescheduled"
                      style={{
                        height:
                          `${Math.max(
                            item.rescheduled * 22,
                            item.rescheduled
                              ? 4
                              : 0
                          )}px`,
                      }}
                      title={
                        `Rescheduled: ${
                          item.rescheduled
                        }`
                      }
                    />

                    <div
                      className="bar cancelled-counsellor"
                      style={{
                        height:
                          `${Math.max(
                            item.cancelledByCounsellor *
                              22,
                            item.cancelledByCounsellor
                              ? 4
                              : 0
                          )}px`,
                      }}
                      title={
                        `Cancelled by Counsellor: ${
                          item.cancelledByCounsellor
                        }`
                      }
                    />

                  </div>

                  <span>
                    {item.date}
                  </span>

                </div>
              )
            )}

          </div>


          <div className="chart-legend">

            <span>
              <i className="legend-dot completed-dot" />
              Completed
            </span>

            <span>
              <i className="legend-dot client-dot" />
              Cancelled by Client
            </span>

            <span>
              <i className="legend-dot rescheduled-dot" />
              Rescheduled
            </span>

            <span>
              <i className="legend-dot counsellor-dot" />
              Cancelled by Counsellor
            </span>

          </div>

        </div>


        {/* Monthly Trend */}

        <div className="report-card">

          <div className="card-header">

            <div>

              <h2>
                Monthly Booking Trend
              </h2>

              <p>
                Number of bookings over time
              </p>

            </div>

          </div>


          <div className="trend-chart">

            {monthlyData.map(
              (item) => {

                const height =
                  (item.bookings /
                    maxBookings) *
                  170;

                return (
                  <div
                    className="trend-column"
                    key={item.month}
                  >

                    <div className="trend-value">
                      {item.bookings}
                    </div>

                    <div className="trend-bar-container">

                      <div
                        className="trend-bar"
                        style={{
                          height:
                            `${height}px`,
                        }}
                      />

                    </div>

                    <span>
                      {item.month}
                    </span>

                  </div>
                );
              }
            )}

          </div>

        </div>

      </div>


      {/* =====================================
          PERFORMANCE
      ====================================== */}

      <div className="performance-grid">


        {/* Completion Rate */}

        <div className="report-card">

          <div className="card-header">

            <div>

              <h2>
                Booking Completion
              </h2>

              <p>
                Overall booking completion rate
              </p>

            </div>

          </div>


          <div className="completion-content">

            <div
              className="completion-circle"
              style={{
                background:
                  `conic-gradient(
                    #127d8a ${
                      summary.completionRate
                    }%,
                    #e8eef2 ${
                      summary.completionRate
                    }% 100%
                  )`,
              }}
            >

              <div>

                <strong>
                  {summary.completionRate}%
                </strong>

                <span>
                  Completed
                </span>

              </div>

            </div>


            <div className="completion-details">

              <div>

                <span>
                  <i className="legend-dot completed-dot" />
                  Completed
                </span>

                <strong>
                  {summary.completed}
                </strong>

              </div>


              <div>

                <span>
                  <i className="legend-dot client-dot" />
                  Cancelled by Client
                </span>

                <strong>
                  {summary.cancelledByClient}
                </strong>

              </div>


              <div>

                <span>
                  <i className="legend-dot rescheduled-dot" />
                  Rescheduled
                </span>

                <strong>
                  {summary.rescheduled}
                </strong>

              </div>


              <div>

                <span>
                  <i className="legend-dot counsellor-dot" />
                  Cancelled by Counsellor
                </span>

                <strong>
                  {summary.cancelledByCounsellor}
                </strong>

              </div>

            </div>

          </div>

        </div>


        {/* Counselling Hours */}

        <div className="report-card">

          <div className="card-header">

            <div>

              <h2>
                Counselling Hours
              </h2>

              <p>
                Total time spent in completed bookings
              </p>

            </div>

          </div>


          <div className="hours-summary">

            <div className="hours-number">

              <Clock3 size={25} />

              <strong>
                {summary.hours.toFixed(1)}
              </strong>

              <span>
                hours
              </span>

            </div>


            <div className="hours-progress">

              <div className="hours-progress-header">

                <span>
                  Monthly target
                </span>

                <strong>
                  80 hours
                </strong>

              </div>


              <div className="progress-track">

                <div
                  className="progress-fill"
                  style={{
                    width:
                      `${Math.min(
                        (summary.hours / 80) *
                          100,
                        100
                      )}%`,
                  }}
                />

              </div>


              <span className="progress-caption">

                {Math.round(
                  (summary.hours / 80) *
                    100
                )}
                % of monthly target

              </span>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================
          DAILY REPORT
      ====================================== */}

      <div className="report-card daily-report">

        <div className="card-header">

          <div>

            <h2>
              Daily Booking Report
            </h2>

            <p>
              Detailed breakdown of your
              counselling activity
            </p>

          </div>

          <span className="record-count">
            {reportData.length} working days
          </span>

        </div>


        <div className="table-wrapper">

          <table>

            <thead>

              <tr>

                <th>
                  Date
                </th>

                <th>
                  Total Bookings
                </th>

                <th>
                  Completed
                </th>

                <th>
                  Cancelled by Client
                </th>

                <th>
                  Rescheduled
                </th>

                <th>
                  Cancelled by Counsellor
                </th>

                <th>
                  Counselling Hours
                </th>

                <th>
                  Completion Rate
                </th>

              </tr>

            </thead>


            <tbody>

              {reportData.map(
                (item) => {

                  const rate =
                    item.total > 0
                      ? Math.round(
                          (item.completed /
                            item.total) *
                            100
                        )
                      : 0;

                  return (
                    <tr
                      key={item.date}
                    >

                      <td className="date-cell">
                        {item.date}
                      </td>

                      <td>
                        <strong>
                          {item.total}
                        </strong>
                      </td>

                      <td>

                        <span className="table-status completed-status">
                          {item.completed}
                        </span>

                      </td>

                      <td>

                        <span className="table-status client-status">
                          {item.cancelledByClient}
                        </span>

                      </td>

                      <td>

                        <span className="table-status rescheduled-status">
                          {item.rescheduled}
                        </span>

                      </td>

                      <td>

                        <span className="table-status counsellor-status">
                          {
                            item.cancelledByCounsellor
                          }
                        </span>

                      </td>

                      <td>
                        {item.hours.toFixed(2)}
                        {" "}
                        hrs
                      </td>

                      <td>

                        <div className="rate-cell">

                          <div className="mini-progress">

                            <div
                              style={{
                                width:
                                  `${rate}%`,
                              }}
                            />

                          </div>

                          <span>
                            {rate}%
                          </span>

                        </div>

                      </td>

                    </tr>
                  );
                }
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}