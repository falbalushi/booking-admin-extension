import Link from "next/link"

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="text-center space-y-8">
        
        <h1 className="text-5xl font-bold tracking-tight">
          Faisal's admin dashboard 
        </h1>

        <Link
          href="/dashboard"
          className="inline-block px-8 py-3 bg-primary text-white rounded-xl shadow-lg hover:opacity-90 transition"
        >
          Enter Dashboard
        </Link>

      </div>
    </div>
  )
}
