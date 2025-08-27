"use client";
import { useState } from "react";
import { addSchool } from "@/lib/api";

export default function SchoolForm() {
    const [form, setForm] = useState({
        name: "",
        address: "",
        latitude: "",
        longitude: "",
    });
    const [message, setMessage] = useState("");

    // 🔹 input change handler
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // 🔹 form submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const data = await addSchool({
                name: form.name,
                address: form.address,
                latitude: parseFloat(form.latitude),
                longitude: parseFloat(form.longitude),
            });

            setMessage(`✅ ${data.message} : ${data.data.name}`);
            setForm({ name: "", address: "", latitude: "", longitude: "" });
            setTimeout(() => {
                setMessage("");
            }, 2000);
        } catch (err) {
            setMessage("❌ " + (err as Error).message);
        }
    };

    return (
        <div className="p-4 border rounded shadow-md">
            <h2 className="text-xl font-bold mb-2 text-shadow-amber-50">➕ Add School</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                <input
                    type="text"
                    name="name"
                    placeholder="School Name"
                    value={form.name}
                    onChange={handleChange}
                    className="border p-2 w-full rounded"
                    required
                />
                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleChange}
                    className="border p-2 w-full rounded"
                    required
                />
                <input
                    type="number"
                    step="any"
                    name="latitude"
                    placeholder="Latitude"
                    value={form.latitude}
                    onChange={handleChange}
                    className="border p-2 w-full rounded"
                    required
                />
                <input
                    type="number"
                    step="any"
                    name="longitude"
                    placeholder="Longitude"
                    value={form.longitude}
                    onChange={handleChange}
                    className="border p-2 w-full rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                    Add School
                </button>
            </form>

            {message && (
                <p className="mt-3 text-sm font-medium text-green-600">{message}</p>
            )}
        </div>
    );
}
