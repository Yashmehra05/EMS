import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplashScreen from "./SplashScreen";
import { IntroBadge } from "./IntroBadge";
import Sidebar from "./Sidebar";
import Reports from "./pages/Reports";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";
import StatsCards from "./StatsCards";
import { motion } from "framer-motion";

export default function App() {
  const [phase, setPhase] = useState("splash"); // splash -> intro -> app
  const [showTable, setShowTable] = useState(false); // table hidden until first save
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase("intro"), 3800);
    return () => clearTimeout(t);
  }, []);

  return (
    <Router>
      {phase === "splash" && <SplashScreen />}

      {phase === "intro" && (
        <div className="splash-wrap">
          <IntroBadge onComplete={() => setPhase("app")} />
        </div>
      )}

      {phase === "app" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            style={{
              display: "flex",
              gap: 24,
              alignItems: "flex-start",
              padding: 24,
            }}
          >
            <Sidebar />
            <div className="container" style={{ flex: 1 }}>
              <Routes>
                {/* Dashboard Route */}
                <Route
                  path="/"
                  element={
                        <>
                          {" "}
                          <header className="hero">
                            {" "}
                            <h2>Employee Management System</h2>{" "}
                            <p>
                              A modern HR dashboard — add employees, view
                              reports and manage your team.
                            </p>{" "}
                          </header>{" "}
                          <StatsCards refreshKey={refreshKey} />{" "}
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "1fr",
                              gap: 18,
                            }}
                          >
                            {" "}
                            {/* Form: onSaved sets showTable true and refresh */}{" "}
                            <EmployeeForm
                              onSaved={() => {
                                setShowTable(true);
                                setRefreshKey((k) => k + 1);
                              }}
                            />{" "}
                            {/* Table: only show if user has saved at least one employee */}{" "}
                            <div
                              style={{ display: showTable ? "block" : "none" }}
                            >
                              {" "}
                              <EmployeeList refreshKey={refreshKey} />{" "}
                            </div>{" "}
                          </div>{" "}
                        </>
                  }
                />
                <Route
                  path="/employees"
                  element={<EmployeeList refreshKey={refreshKey} />}
                />

                {/* Reports Page */}
                <Route path="/reports" element={<Reports />} />
              </Routes>
            </div>
          </div>
        </motion.div>
      )}
    </Router>
  );
}
