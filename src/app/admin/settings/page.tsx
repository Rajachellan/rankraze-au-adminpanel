export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Settings</h1>
      <div className="bg-white p-6 rounded-xl shadow">
        <label className="block mb-4">
          <span className="text-gray-700">Site Name</span>
          <input type="text" className="mt-1 block w-full rounded border-gray-300" defaultValue="My Admin Panel" />
        </label>
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Save
        </button>
      </div>
    </div>
  );
}
