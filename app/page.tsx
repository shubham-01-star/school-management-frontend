"use client";

import { useEffect, useState } from "react";
import { listSchools } from "@/lib/api";

export default function Home() {
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          const data = await listSchools(lat, lng);
          setSchools(data.data || []); // API response me schools `data` key ke andar hai
        } catch (err) {
          setError("Failed to fetch schools");
          console.error(err);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError("Location access denied.");
        setLoading(false);
      }
    );
  }, []);

  const totalSchools = schools.length;
  const nearestSchool = schools.length > 0 ? schools[0].name : "No school found";

  return (
    <div className="p-8 m-5">
      <h2 className="text-2xl font-bold mb-6">📊 Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Schools */}
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Total Schools</h3>
          <p className="text-3xl mt-2 font-bold text-blue-600">
            {loading ? "..." : totalSchools}
          </p>
        </div>

        {/* Nearest School */}
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="text-lg font-semibold text-gray-700">Nearest School</h3>
          <p className="mt-2 text-gray-700">
            {loading ? "Loading..." : error ? error : nearestSchool}
          </p>
        </div>

        {/* Quick Link - Add School */}
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">➕ Add a School</h3>
          <p className="text-sm text-gray-600 mb-3">
            Add new schools with name, address and location.
          </p>
          <a
            href="/add-school"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Go to Add School
          </a>
        </div>

        {/* Quick Link - List Schools */}
        <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">📍 Find Schools</h3>
          <p className="text-sm text-gray-600 mb-3">
            View and sort schools based on your location.
          </p>
          <a
            href="/schools"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Go to List Schools
          </a>
        </div>
      </div>
    </div>
  );
}
