"use client";

import { useState } from "react";
import { registerUser } from "../../services/api";
import Link from "next/link";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const validate = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Invalid email address";
    if (formData.password.length < 6) return "Password must be at least 6 characters long";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setStatus({ loading: false, success: false, error: validationError });
      return;
    }

    setStatus({ loading: true, success: false, error: null });
    try {
      await registerUser(formData.name, formData.email, formData.password);
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: "", email: "", password: "" });
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.message });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Join To-Do Waves today</p>

        {status.success && (
          <div style={styles.successBox}>
            <p>Registration successful! You can now <Link href="/login" style={styles.linkText}>Log In</Link>.</p>
          </div>
        )}

        {status.error && (
          <div style={styles.errorBox}>
            <p>{status.error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              placeholder="Pragati Tayade"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={styles.input}
              disabled={status.loading}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="pragati@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={styles.input}
              disabled={status.loading}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              style={styles.input}
              disabled={status.loading}
            />
          </div>

          <button type="submit" style={styles.button} disabled={status.loading}>
            {status.loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account? <Link href="/login" style={styles.link}>Log in</Link>
        </p>
      </div>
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
    padding: "1rem",
  },
  card: {
    backgroundColor: "#1F2937",
    border: "1px solid #374151",
    borderRadius: "16px",
    padding: "2.5rem 2rem",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "800",
    margin: "0 0 0.25rem 0",
    textAlign: "center",
    background: "linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: "0.95rem",
    color: "#9CA3AF",
    margin: "0 0 2rem 0",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: "500",
    color: "#D1D5DB",
  },
  input: {
    backgroundColor: "#111827",
    border: "1px solid #374151",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    color: "#F3F4F6",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.2s",
  },
  button: {
    backgroundColor: "#6D28D9",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "8px",
    padding: "0.85rem",
    fontWeight: "600",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "background-color 0.2s",
    marginTop: "0.5rem",
  },
  successBox: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    border: "1px solid rgba(16, 185, 129, 0.2)",
    color: "#34D399",
    padding: "0.75rem 1rem",
    borderRadius: "8px",
    marginBottom: "1.5rem",
    fontSize: "0.9rem",
    lineHeight: "1.4",
  },
  errorBox: {
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    color: "#F87171",
    padding: "0.75rem 1rem",
    borderRadius: "8px",
    marginBottom: "1.5rem",
    fontSize: "0.9rem",
    lineHeight: "1.4",
  },
  linkText: {
    color: "#60A5FA",
    textDecoration: "underline",
    fontWeight: "600",
  },
  footerText: {
    fontSize: "0.9rem",
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: "1.5rem",
    marginBottom: "0",
  },
  link: {
    color: "#8B5CF6",
    textDecoration: "none",
    fontWeight: "600",
  },
};
