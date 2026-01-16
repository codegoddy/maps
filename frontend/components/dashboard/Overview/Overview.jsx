"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import NetworkMap from "../NetworkMap/NetworkMap";
import { apiRequest } from "../../../lib/api";
import { Loader2, MapPin, Search, X } from "lucide-react";

let ttServices = null; // TomTom services for client-side search

export default function Overview() {
  const [reports, setReports] = useState([]);
  const [maintenanceTasks, setMaintenanceTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReport, setNewReport] = useState({
    title: "",
    type: "Bad Road",
    location: "",
    latitude: null,
    longitude: null,
    description: "",
    severity: "Medium"
  });

  // Location Search State for Reports
  const [reportSearchQuery, setReportSearchQuery] = useState("");
  const [reportSuggestions, setReportSuggestions] = useState([]);
  const [isReportSearching, setIsReportSearching] = useState(false);
  const [showReportSuggestions, setShowReportSuggestions] = useState(false);
  const reportSearchTimeoutRef = useRef(null);

  const TOMTOM_KEY = process.env.NEXT_PUBLIC_TOMTOM_KEY;

  useEffect(() => {
    // Initialize TomTom Services if not already
    async function initTomTomServices() {
      if (!ttServices && TOMTOM_KEY) {
        try {
          const ttServicesModule = await import('@tomtom-international/web-sdk-services');
          ttServices = ttServicesModule.default;
        } catch (error) {
          console.error("Failed to load TomTom Services SDK:", error);
        }
      }
    }
    initTomTomServices();

    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch Recent Reports
      const reportsData = await apiRequest('/api/reports', { method: 'GET' });
      setReports(reportsData || []);

      // Fetch Active Maintenance (Roads with type=Maintenance and status=In Progress)
      const maintenanceData = await apiRequest('/api/roads', { method: 'GET' });
      setMaintenanceTasks(maintenanceData || []);
      
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      setReports([]);
      setMaintenanceTasks([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle report form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewReport((prev) => ({ ...prev, [name]: value }));
  };

  // Search for report locations
  const handleReportSearchChange = (e) => {
    const query = e.target.value;
    setReportSearchQuery(query);
    setNewReport(prev => ({ ...prev, location: query, latitude: null, longitude: null })); // Clear lat/lng on new search
    
    if (reportSearchTimeoutRef.current) clearTimeout(reportSearchTimeoutRef.current);
    
    if (query.length > 2 && ttServices && TOMTOM_KEY) {
      setIsReportSearching(true);
      reportSearchTimeoutRef.current = setTimeout(async () => {
        try {
          const response = await ttServices.services.fuzzySearch({
            key: TOMTOM_KEY,
            query: query,
            limit: 5
          });
          setReportSuggestions(response.results || []);
          setShowReportSuggestions(true);
        } catch (err) {
          console.error("Report location search failed", err);
        } finally {
          setIsReportSearching(false);
        }
      }, 500);
    } else {
      setReportSuggestions([]);
      setShowReportSuggestions(false);
      setIsReportSearching(false);
    }
  };

  // Select a search result for report location
  const selectReportLocation = (result) => {
    const address = result.address.freeformAddress;
    setReportSearchQuery(address);
    setNewReport(prev => ({
      ...prev,
      location: address,
      latitude: result.position.lat,
      longitude: result.position.lon
    }));
    setShowReportSuggestions(false);
  };

  const handleAddReport = async (e) => {
    e.preventDefault();
    if (!newReport.title.trim() || !newReport.location.trim()) {
      alert("Please fill in title and location.");
      return;
    }

    try {
      await apiRequest('/api/reports', {
        method: 'POST',
        body: JSON.stringify(newReport)
      });
      
      // Refresh data
      fetchDashboardData();
      
      // Reset form
      setNewReport({
        title: "",
        type: "Bad Road",
        location: "",
        latitude: null,
        longitude: null,
        description: "",
        severity: "Medium"
      });
      setReportSearchQuery("");
      setShowAddForm(false);
    } catch (error) {
      console.error("Failed to create report:", error);
      alert("Failed to submit report. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6 animate-pulse">
        <div className="h-64 bg-white/5 rounded-2xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-48 bg-white/5 rounded-2xl"></div>
          <div className="h-48 bg-white/5 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-text-main w-full max-w-full overflow-x-hidden">
      
      {/* Main Content */}
      <div className="space-y-4 px-4 md:px-6 pb-6">
        
        {/* Network Map - Full width */}
        <NetworkMap incidentCount={reports.length} />
      </div>
    </div>
  );
}