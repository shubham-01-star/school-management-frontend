// lib/api.ts
const BASE_URL = "https://school-management-wz47.onrender.com/api";

export async function addSchool(school: {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}) {
  const res = await fetch(`${BASE_URL}/addSchool`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(school),
  });

  if (!res.ok) {
    throw new Error("Failed to add school");
  }

  return res.json();
}

export async function listSchools(lat: number, lng: number) {
  const res = await fetch(
    `https://school-management-wz47.onrender.com/api/listSchools?lat=${lat}&lng=${lng}`,
    {
      headers: {
        "Content-Type": "application/json",
        Origin: "localhost",
      },
      cache: "no-store", 
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch schools");
  }

  return res.json();
}

