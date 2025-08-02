import React, { useState, useEffect } from "react";
import { Outlet, Route, Routes, Navigate } from "react-router-dom";
import { AdminHeader, AdminLogin, Sidebar } from "../../index";
import NotFound from "../../client/pages/NotFound";
 // Import the AdminLogin component
 import '../admin.css'

const AdminLayout = () => {
  const [isActive, setIsActive] = useState(false);
  const [loading, setLoading] = useState(true);
  let timeout; // Define timeout variable

  useEffect(() => {
    const userEmail = sessionStorage.getItem("userEmail");
    const isActive = sessionStorage.getItem("isActive");

    if (!userEmail || isActive !== "true") {
      setIsActive(false);
    } else {
      setIsActive(true);
      // Set a timeout to clear session after 30 minutes
      timeout = setTimeout(() => {
        sessionStorage.clear();
        setIsActive(false);
      }, 10 * 60 * 1000); // 30 minutes in milliseconds
    }
    setLoading(false);
    
    // Event listeners for user activity
    const resetTimeout = () => {
      clearTimeout(timeout); // Reset the timeout
      timeout = setTimeout(() => {
        sessionStorage.clear();
        setIsActive(false);
      }, 10 * 60 * 1000); // Reset the timeout to 30 minutes
    };

    const activityEvents = ["mousedown", "mousemove", "keypress", "scroll", "touchstart"];
    activityEvents.forEach(event => {
      window.addEventListener(event, resetTimeout);
    });

    // Cleanup event listeners
    return () => {
      activityEvents.forEach(event => {
        window.removeEventListener(event, resetTimeout);
      });
    };
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isActive) {
    return <AdminLogin />
  }

    // If the user is logged in, render the admin layout with sidebar and header
    return (
        <div>
            <Sidebar />
            <main className="mainAdmin">
                <AdminHeader />
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
