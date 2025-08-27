"use client";
import { useEffect, useState } from "react";
import { listSchools } from "@/lib/api";

export default function SchoolList() {
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lat, setLat] = useState<number | "">("");
  const [lng, setLng] = useState<number | "">("");

  // function to fetch schools
  const fetchSchools = async (latitude: number, longitude: number) => {
    setLoading(true);
    setError("");
    try {
      const data = await listSchools(latitude, longitude);
      setSchools(data.data); // already sorted from backend
    } catch (err) {
      setError("❌Could not fetch schools");
    } finally {
      setLoading(false);
    }
  };

  // auto detect location once on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchSchools(pos.coords.latitude, pos.coords.longitude);
        },
        () => {
          fetchSchools(28.61, 77.23);
        }
      );
    } else {
      fetchSchools(28.61, 77.23);
    }
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">🏫 Nearby Schools</h2>

      {/* manual search form */}
      <form
        className="flex gap-2 mb-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (lat && lng) {
            fetchSchools(Number(lat), Number(lng));
          }
        }}
      >
        <input
          type="number"
          placeholder="Latitude"
          value={lat}
          onChange={(e) => setLat(e.target.value ? Number(e.target.value) : "")}
          className="p-2 border rounded w-1/3"
        />
        <input
          type="number"
          placeholder="Longitude"
          value={lng}
          onChange={(e) => setLng(e.target.value ? Number(e.target.value) : "")}
          className="p-2 border rounded w-1/3"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded"
        >
          Search
        </button>
      </form>

      {/* loading & error states */}
      {loading && <p>⏳ Loading schools...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* list of schools */}
      <ul className="space-y-3 text-gray-700">
        {schools.map((school) => (
          <li
            key={school.id}
            className="p-4 border rounded shadow-sm bg-white"
          >
            <h3 className="font-semibold">{school.name}</h3>
            <p className="text-sm text-gray-600">{school.address}</p>
            <p className="text-sm text-blue-600">
              📍 {school.distance_km.toFixed(2)} km away
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
