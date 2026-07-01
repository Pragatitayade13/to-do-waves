"use client";

import { useEffect, useState } from "react";
import { getHealth } from "../services/api";

export default function Home() {
  const [status, setStatus] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    getHealth()
      .then((data) => setStatus({ loading: false, data, error: null }))
      .catch((err) => setStatus({ loading: false, data: null, error: err.message }));
  }, []);

  return (
    <div style={styles.container}>
      <main style={styles.main}>
        <h1 style={styles.title}>To-Do Waves</h1>
        <p style={styles.subtitle}>Modern Task Management System</p>
        
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Backend Integration Status</h2>
          {status.loading && <p style={styles.loading}>Connecting to backend...</p>}
          {status.error && (
            <div style={styles.errorContainer}>
              <span style={styles.statusDotError}></span>
              <p style={styles.errorText}>Offline: {status.error}</p>
            </div>
          )}
          {status.data && (
            <div style={styles.successContainer}>
              <span style={styles.statusDotSuccess}></span>
              <p style={styles.successText}>Online: {status.data.message}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#0B0F19",
    color: "#F3F4F6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  },
  main: {
    textAlign: "center",
    padding: "2rem",
  },
  title: {
    fontSize: "3.5rem",
    fontWeight: "800",
    letterSpacing: "-0.05em",
    background: "linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    margin: "0 0 0.5rem 0",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#9CA3AF",
    margin: "0 0 3rem 0",
  },
  card: {
    backgroundColor: "#1F2937",
    border: "1px solid #374151",
    borderRadius: "16px",
    padding: "2rem",
    minWidth: "320px",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
  },
  cardTitle: {
    fontSize: "1.1rem",
    fontWeight: "600",
    margin: "0 0 1.5rem 0",
    color: "#E5E7EB",
  },
  loading: {
    color: "#9CA3AF",
    fontSize: "0.95rem",
  },
  errorContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  },
  errorText: {
    color: "#EF4444",
    margin: 0,
    fontSize: "0.95rem",
    fontWeight: "500",
  },
  statusDotError: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: "#EF4444",
    boxShadow: "0 0 8px #EF4444",
  },
  successContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  },
  successText: {
    color: "#10B981",
    margin: 0,
    fontSize: "0.95rem",
    fontWeight: "500",
  },
  statusDotSuccess: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: "#10B981",
    boxShadow: "0 0 8px #10B981",
  },
};
