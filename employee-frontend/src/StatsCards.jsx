import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getEmployees } from "./services/employees";

export default function StatsCards({ refreshKey }) {
  const [counts, setCounts] = useState({ total: 0, managers: 0, developers: 0 });

  useEffect(() => {
    (async () => {
      try {
        // Call the summary endpoint instead of fetching full list
        const res = await fetch("http://localhost:8080/api/employees/summary");
        const data = await res.json();
        setCounts({
          total: data.totalEmployees || 0,
          managers: data.managers || 0,
          developers: data.developers || 0,
        });
      } catch (error) {
        console.error("Failed to fetch employee summary:", error);
      }
    })();
  }, [refreshKey]);

  return (
    <motion.div
      className="stats-grid"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="stat card">
        <div style={{ fontSize: 14, color: "var(--muted)" }}>Total Employees</div>
        <div style={{ fontSize: 22, fontWeight: 800 }}>{counts.total}</div>
      </div>

      <div className="stat card">
        <div style={{ fontSize: 14, color: "var(--muted)" }}>Managers</div>
        <div style={{ fontSize: 22, fontWeight: 800 }}>{counts.managers}</div>
      </div>

      <div className="stat card">
        <div style={{ fontSize: 14, color: "var(--muted)" }}>Developers</div>
        <div style={{ fontSize: 22, fontWeight: 800 }}>{counts.developers}</div>
      </div>
    </motion.div>
  );
}
