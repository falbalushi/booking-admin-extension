
export default function DashboardHome() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Employees</h3>
        <p className="text-3xl font-bold mt-4">24</p>
      </div>
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Policies</h3>
        <p className="text-3xl font-bold mt-4">6</p>
      </div>
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <h3 className="text-lg font-semibold">Approvals</h3>
        <p className="text-3xl font-bold mt-4">9</p>
      </div>
    </div>
  )
}
