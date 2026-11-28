// components/MetricCard.jsx
import React from "react";

export default function MetricCard({ title, value }) {
  return (
    <div className="bg-secondary p-4 rounded">
      <p className="text-text-muted text-sm font-medium mb-1">{title}</p>
      <p className="text-text text-2xl font-bold">{value}</p>
    </div>
  );
}
