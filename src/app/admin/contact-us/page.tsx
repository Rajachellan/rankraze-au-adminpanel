"use client";

import { useCallback, useEffect, useState } from "react";
import { Phone, RefreshCw, Search } from "lucide-react";
import { api } from "@/lib/api";

interface Lead {
  _id: string;
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message?: string;
  sourcePage?: string;
  createdAt: string;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function truncate(text: string, max = 48) {
  if (!text) return "—";
  return text.length > max ? `${text.slice(0, max)}…` : text;
}

export default function LeadsPage() {
  const now = new Date();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterByMonth, setFilterByMonth] = useState(false);
  const [month, setMonth] = useState(now.getMonth().toString());
  const [year, setYear] = useState(now.getFullYear().toString());
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      if (filterByMonth) {
        params.set("month", month);
        params.set("year", year);
      }
      const query = params.toString() ? `?${params.toString()}` : "";
      const response = await api.get(`/forms${query}`);
      setLeads(response.data || []);
      setTotal(response.total ?? response.data?.length ?? 0);
      setSelectedLead((current) => {
        if (!current) return null;
        return (response.data || []).find((lead: Lead) => lead._id === current._id) || null;
      });
    } catch (err: any) {
      setError(err.message || "Failed to load leads");
      setLeads([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, filterByMonth, month, year]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  const years = Array.from({ length: 5 }, (_, i) => (now.getFullYear() - 2 + i).toString());

  return (
    <div className="space-y-6 pb-10">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
              <Phone size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
              <p className="text-sm text-gray-500">
                {loading ? "Loading…" : `${total} lead${total === 1 ? "" : "s"} in database`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchLeads}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-60"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="p-6 space-y-4 border-b border-gray-100">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by name, email, phone, subject, or page…"
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              <Search size={16} />
              Search
            </button>
          </form>

          <label className="inline-flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={filterByMonth}
              onChange={(e) => setFilterByMonth(e.target.checked)}
              className="rounded border-gray-300"
            />
            Filter by month
          </label>

          {filterByMonth && (
            <div className="flex flex-wrap gap-3">
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 bg-white"
              >
                {MONTHS.map((label, index) => (
                  <option key={label} value={index.toString()}>
                    {label}
                  </option>
                ))}
              </select>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 bg-white"
              >
                {years.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {error && (
          <div className="mx-6 mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="px-4 py-3 text-left font-semibold">DATE</th>
                <th className="px-4 py-3 text-left font-semibold">NAME</th>
                <th className="px-4 py-3 text-left font-semibold">CONTACT</th>
                <th className="px-4 py-3 text-left font-semibold">SUBJECT</th>
                <th className="px-4 py-3 text-left font-semibold">SOURCE PAGE</th>
                <th className="px-4 py-3 text-left font-semibold">MESSAGE</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                    Loading leads…
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                    No leads found.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead._id}
                    onClick={() => setSelectedLead(lead)}
                    className={`border-b border-gray-100 cursor-pointer transition-colors ${
                      selectedLead?._id === lead._id ? "bg-blue-50" : "hover:bg-gray-50"
                    }`}
                  >
                    <td className="px-4 py-4 text-gray-700 whitespace-nowrap">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-4 py-4 font-medium text-gray-900">{lead.name}</td>
                    <td className="px-4 py-4 text-gray-700">
                      <div>{lead.email}</div>
                      <div className="text-gray-500">{lead.phone}</div>
                    </td>
                    <td className="px-4 py-4 text-gray-700">{truncate(lead.subject || "—", 36)}</td>
                    <td className="px-4 py-4 text-gray-700">{lead.sourcePage || "unknown"}</td>
                    <td className="px-4 py-4 text-gray-700">{truncate(lead.message || "—")}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {selectedLead && (
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
            <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase mb-2">
              Full message
            </p>
            <p className="text-gray-800 whitespace-pre-wrap">
              {selectedLead.message || "No message provided."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
