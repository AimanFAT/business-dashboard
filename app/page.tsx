"use client";

import React from "react";

export default function Page() {
  // Sample KPI data
  const kpis = [
    { title: "Revenue", value: "$120,000", change: "+12%" },
    { title: "Orders", value: "1,450", change: "+5%" },
    { title: "Customers", value: "320", change: "+8%" },
    { title: "Conversion Rate", value: "3.5%", change: "-1%" },
  ];

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-6">
      <h1 className="text-3xl font-bold mb-8">📊 Business KPI Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
        {kpis.map((kpi, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center justify-center"
          >
            <h2 className="text-lg font-semibold">{kpi.title}</h2>
            <p className="text-2xl font-bold mt-2">{kpi.value}</p>
            <span
              className={`mt-2 text-sm font-medium ${
                kpi.change.startsWith("+") ? "text-green-600" : "text-red-600"
              }`}
            >
              {kpi.change}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
