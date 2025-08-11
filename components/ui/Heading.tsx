import type React from "react"

export default function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-2 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text ">
      {children}
    </h1>
  )
}
