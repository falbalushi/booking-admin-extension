
import Link from 'next/link'
import { LayoutDashboard, Users, FileText } from 'lucide-react'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-8">
        <h2 className="text-2xl font-semibold">Admin</h2>
        <nav className="flex flex-col gap-6 text-gray-300">
          <Link href="/dashboard" className="flex items-center gap-2 hover:text-white transition">
            <LayoutDashboard size={18}/> Dashboard
          </Link>
          <Link href="/dashboard/employees" className="flex items-center gap-2 hover:text-white transition">
            <Users size={18}/> Employees
          </Link>
          <Link href="/dashboard/policies" className="flex items-center gap-2 hover:text-white transition">
            <FileText size={18}/> Policies
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-10 bg-gray-100 dark:bg-gray-950">
        {children}
      </main>
    </div>
  )
}
