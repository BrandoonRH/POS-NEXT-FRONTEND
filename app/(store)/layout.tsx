import type React from "react"
import ShoppingCart from "@/components/cart/ShoppingCart"
import MainNav from "@/components/ui/MainNav"
import ToastNotification from "@/components/ui/ToastNotification"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <MainNav />
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="lg:flex lg:min-h-screen">
          {/* Main Content Area */}
          <div className="flex-1 lg:h-screen lg:overflow-y-auto">
            <div className="container mx-auto px-4 py-8 lg:px-8 lg:py-12 pb-32 lg:pb-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6 lg:p-8">
                {children}
              </div>
            </div>
          </div>

          {/* Shopping Cart Sidebar */}
          <aside className="lg:w-96 lg:h-screen lg:overflow-y-auto bg-gradient-to-b from-white to-slate-50 border-l border-slate-200 shadow-2xl">
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 p-6 z-10">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🛒</span>
                </div>
                Carrito de Compras
              </h2>
            </div>
            <div className="p-6">
              <ShoppingCart />
            </div>
          </aside>
        </div>
      </main>
      <ToastNotification />
    </>
  )
}
