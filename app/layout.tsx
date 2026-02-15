
'use client'
import './globals.css'
import { useEffect, useState } from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <html lang="en">
      <body>
        <div className="flex justify-end p-4 bg-white dark:bg-gray-900 border-b dark:border-gray-800">
          <button 
            onClick={() => setDark(!dark)}
            className="px-4 py-2 rounded-lg bg-primary text-white shadow hover:opacity-90 transition"
          >
            Toggle {dark ? "Light" : "Dark"}
          </button>
        </div>
        {children}
      </body>
    </html>
  )
}
