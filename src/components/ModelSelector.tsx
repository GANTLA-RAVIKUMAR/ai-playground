"use client";

import { useEffect, useState } from "react";

export default function ModelSelector() {
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/models")
      .then((res) => res.json())
      .then((data) => {
        setModels(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load models");
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="w-full rounded-3xl border bg-white shadow-xl p-6">
        Loading models...
      </div>
    );

  if (error)
    return (
      <div className="w-full rounded-3xl border bg-white shadow-xl p-6 text-red-500">
        {error}
      </div>
    );

  return (
    <div className="w-full rounded-3xl border bg-white shadow-xl p-6" aria-label="Model Selector">
      <h2 className="text-2xl font-bold mb-4">Model Selector</h2>

      <select
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        aria-label="Model Selector"
      >
        {models.map((model) => (
          <option key={model.id}>{model.name}</option>
        ))}
      </select>
    </div>
  );
}
