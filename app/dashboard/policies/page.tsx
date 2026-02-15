
export default function Policies() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-8 max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Travel Policy</h1>
      <div className="space-y-4">
        <input
          placeholder="Max Budget"
          className="w-full p-3 rounded-xl border bg-gray-50 dark:bg-gray-900 dark:border-gray-700"
        />
        <input
          placeholder="Approval Level"
          className="w-full p-3 rounded-xl border bg-gray-50 dark:bg-gray-900 dark:border-gray-700"
        />
        <button className="w-full bg-primary text-white py-3 rounded-xl hover:opacity-90 transition">
          Save Policy
        </button>
      </div>
    </div>
  )
}
