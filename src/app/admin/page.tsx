export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Unique Visitors</h2>
          <p className="text-3xl font-bold">1,245</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Page View</h2>
          <p className="text-3xl font-bold">5782</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Events</h2>
          <p className="text-3xl font-bold">39,000</p>
        </div>
      </div>
    </div>
  );
}
