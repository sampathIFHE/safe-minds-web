"use client";

import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { getCounsellors } from "@/services/client.service";
import "./counsellors.css";
import { useRouter } from "next/navigation";


interface Counsellor {
  id: string;
  firstName: string;
  lastName?: string;
  languages?: string[];
  school?: string;
}


export default function CounsellorSelection() {
  const [counsellors, setCounsellors] = useState<Counsellor[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const onCounsellorSelect = async(counsellor:any)=>{
    sessionStorage.setItem("counsellorId",counsellor.id )
    router.push(
        "/client/bookSession"
      )
  }
  useEffect(() => {
    const fetchCounsellors = async () => {
      try {
        const response = await getCounsellors();
        setCounsellors(response.data || response);
      } catch (error) {
        console.error("Failed to fetch counsellors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounsellors();
  }, []);

  const filteredCounsellors = counsellors.filter((counsellor) => {
    const fullName = `${counsellor.firstName} ${
      counsellor.lastName || ""
    }`.toLowerCase();

    const school = counsellor.school?.toLowerCase() || "";

    const languages =
      counsellor.languages?.join(" ").toLowerCase() || "";

    const searchText = search.toLowerCase();

    return (
      fullName.includes(searchText) ||
      school.includes(searchText) ||
      languages.includes(searchText)
    );
  });

  return (
    <section className="counsellor-page">
      {/* Header */}
      <div className="counsellor-header">
        <button
          type="button"
          className="back-button"
          onClick={() => window.history.back()}
        >
          <i className="pi pi-arrow-left" />
        </button>

        <div className="header-content">
          <h1>Select Counsellor</h1>

          <p>Choose a counsellor to book your session</p>
        </div>
      </div>

      {/* Search */}
      <div className="counsellor-search-row">
        <div className="search-wrapper">
          <i className="pi pi-search search-icon" />

          <InputText
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, specialization..."
            className="counsellor-search"
          />
        </div>

        <button
          type="button"
          className="filter-button"
          aria-label="Filter counsellors"
        >
          <i className="pi pi-filter" />
        </button>
      </div>

      {/* Counsellors */}
      <div className="counsellor-list">
        {loading ? (
          <div className="counsellor-loading">
            <i className="pi pi-spin pi-spinner" />
            <span>Loading counsellors...</span>
          </div>
        ) : filteredCounsellors.length === 0 ? (
          <div className="counsellor-empty">
            <div className="empty-icon">
              <i className="pi pi-users" />
            </div>

            <h3>No counsellors found</h3>

            <p>
              There are currently no counsellors available.
            </p>
          </div>
        ) : (
          filteredCounsellors.map((counsellor) => {
            const fullName = `${counsellor.firstName} ${
              counsellor.lastName || ""
            }`.trim();

            return (
              <button
                type="button"
                key={counsellor.id}
                className="counsellor-item"
                onClick={() => onCounsellorSelect(counsellor)}
              >
                {/* Profile */}
                <div className="counsellor-avatar">
                  <i className="pi pi-user" />
                </div>

                {/* Details */}
                <div className="counsellor-info">
                  <h3>{fullName}</h3>

                  <span className="counsellor-specialization">
                    Clinical Psychologist
                  </span>

                  <div className="counsellor-meta">
                    {counsellor.school && (
                      <>
                        <span>{counsellor.school}</span>
                        <span className="meta-dot">•</span>
                      </>
                    )}

                    <span>
                      {counsellor.languages?.length
                        ? counsellor.languages.join(", ")
                        : "English"}
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="counsellor-arrow">
                  <i className="pi pi-angle-right" />
                </div>
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}