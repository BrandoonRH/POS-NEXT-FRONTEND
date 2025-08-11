import type React from "react"
import AdminNav from "@/components/ui/AdminNav"
import ToastNotification from "@/components/ui/ToastNotification"


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <AdminNav />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-8 lg:px-8">
          <div className="bg-white shadow-xl rounded-2xl border border-slate-200 w-full mx-auto p-8 lg:p-12 lg:w-4/5 xl:w-3/4">
            {children}
          </div>
        </div>
      </div>
      <ToastNotification />
    </>
  )
}
