import SchoolList from "@/components/SchoolList";

export default function SchoolsPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🏫 Nearby Schools</h1>
      <SchoolList />
    </div>
  );
}
