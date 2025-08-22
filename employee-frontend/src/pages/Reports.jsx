// src/pages/Reports.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Reports() {
  const [timeData, setTimeData] = useState([]);
  const [roleCounts, setRoleCounts] = useState({ Managers: 0, Developers: 0 });

  useEffect(() => {
    // Employees Over Time
    fetch("http://localhost:8080/api/employees/employees-over-time")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // ensure ascending by date
          const sorted = [...data].sort((a, b) =>
            a.date.localeCompare(b.date)
          );
          setTimeData(sorted);
        } else {
          console.error("Expected array but got:", data);
          setTimeData([]);
        }
      })
      .catch((err) =>
        console.error("Error fetching employees-over-time:", err)
      );

    // Role Distribution
    fetch("http://localhost:8080/api/employees/role-distribution")
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === "object") {
          setRoleCounts({
            Managers: Number(data.Managers || 0),
            Developers: Number(data.Developers || 0),
          });
        } else {
          console.error("Expected object but got:", data);
          setRoleCounts({ Managers: 0, Developers: 0 });
        }
      })
      .catch((err) => console.error("Error fetching role-distribution:", err));
  }, []);

  // Build donut data + percentages
  const roleData = useMemo(() => {
    const total = (roleCounts.Managers || 0) + (roleCounts.Developers || 0);
    const pct = (n) => (total === 0 ? 0 : Math.round((n * 100) / total));
    return [
      {
        name: `Managers (${pct(roleCounts.Managers)}%)`,
        rawName: "Managers",
        value: roleCounts.Managers || 0,
        percent: pct(roleCounts.Managers || 0),
      },
      {
        name: `Developers (${pct(roleCounts.Developers)}%)`,
        rawName: "Developers",
        value: roleCounts.Developers || 0,
        percent: pct(roleCounts.Developers || 0),
      },
    ];
  }, [roleCounts]);

  const COLORS = ["#0088FE", "#00C49F"];

  // simple responsive wrapper styles (no external UI libs)
  const wrap = {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
  };
  const card = {
    background: "#fff",
    borderRadius: "16px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.06), 0 8px 20px rgba(0,0,0,0.06)",
    padding: "16px",
    flex: "1 1 520px",
    minWidth: "520px",
  };

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
        Employee Reports
      </h1>

      <div style={wrap}>
        {/* Employees Over Time */}
        <div style={card}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
            Employees Over Time
          </h2>
          {/* Fixed-size chart to avoid ResponsiveContainer issues */}
          <LineChart width={560} height={380} data={timeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#8884d8"
              strokeWidth={3}
              dot
            />
          </LineChart>
        </div>

        {/* Role Distribution */}
        <div style={card}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
            Role Distribution
          </h2>
          <PieChart width={560} height={380}>
            <Pie
              data={roleData}
              dataKey="value"
              nameKey="name"
              cx={280}
              cy={190}
              innerRadius={90}
              outerRadius={140}
              paddingAngle={3}
              label
            >
              {roleData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </div>
      </div>
    </div>
  );
}
