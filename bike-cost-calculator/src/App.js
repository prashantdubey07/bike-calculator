import React, { useState } from "react";
import { calculateOwnership } from "./costEngine";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function App() {
  const [km, setKm] = useState(10000);
  const [years, setYears] = useState(5);
  const [city, setCity] = useState(1.2);
  const [style, setStyle] = useState("normal");
  const [plan, setPlan] = useState(false);
  const [fuel, setFuel] = useState(105);
  const [loan, setLoan] = useState(false);

  const bikes = ["G310GS", "F450GS", "KTM390", "Himalayan450"];

  const results = bikes.map(b =>
    ({ name: b, ...calculateOwnership({
      bike: b,
      annualKm: km,
      years,
      cityFactor: city,
      ridingStyle: style,
      inclusivePlan: plan,
      fuelPrice: fuel,
      loan
    }) })
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        🏍️ Bike Ownership Cost Calculator (India)
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Controls */}
        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Inputs</h2>

          <label>Annual KM: {km}</label>
          <input type="range" min="3000" max="25000"
            className="w-full mb-3"
            value={km} onChange={e => setKm(+e.target.value)} />

          <label>Ownership</label>
          <select className="w-full mb-3 p-2 border rounded"
            onChange={e => setYears(+e.target.value)}>
            <option value={3}>3 Years</option>
            <option value={5}>5 Years</option>
          </select>

          <label>City Tier</label>
          <select className="w-full mb-3 p-2 border rounded"
            onChange={e => setCity(+e.target.value)}>
            <option value={1.2}>Tier 1</option>
            <option value={1.0}>Tier 2</option>
            <option value={0.8}>Independent</option>
          </select>

          <label>Riding Style</label>
          <select className="w-full mb-3 p-2 border rounded"
            onChange={e => setStyle(e.target.value)}>
            <option value="normal">Normal</option>
            <option value="aggressive">Aggressive</option>
          </select>

          <label className="flex items-center gap-2 mb-2">
            <input type="checkbox" onChange={e => setPlan(e.target.checked)} />
            BMW Inclusive Plan
          </label>

          <label>Fuel Price (₹)</label>
          <input type="number"
            className="w-full mb-3 p-2 border rounded"
            value={fuel}
            onChange={e => setFuel(+e.target.value)} />

          <label className="flex items-center gap-2">
            <input type="checkbox" onChange={e => setLoan(e.target.checked)} />
            Include Loan Cost
          </label>
        </div>

        {/* Chart */}
        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Total Cost Comparison</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={results}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#3b82f6" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown Cards */}
      <div className="grid md:grid-cols-4 gap-4 mt-6">
        {results.map(r => (
          <div key={r.name} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold text-lg mb-2">{r.name}</h3>
            <p className="text-blue-600 font-semibold mb-2">₹{r.total}</p>

            <div className="text-sm text-gray-600">
              <p>Service: ₹{r.breakdown.service}</p>
              <p>Wear: ₹{r.breakdown.wear}</p>
              <p>Fuel: ₹{r.breakdown.fuel}</p>
              <p>Insurance: ₹{r.breakdown.insurance}</p>
              <p>EMI: ₹{r.breakdown.emi}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}