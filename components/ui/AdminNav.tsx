"use client"
import Link from "next/link"
import Logo from "@/components/ui/Logo"
import { usePathname } from "next/navigation"
import { Package, TrendingUp, Store, Menu, X } from "lucide-react"
import { useState } from "react"

export default function AdminNav() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const isActive = (path: string) => {
    return pathname.startsWith(path)
  }

  const navLinks = [
    {
      href: "/admin/products",
      label: "Productos",
      icon: Package,
      isActive: isActive("/admin/products"),
    },
    {
      href: "/admin/sales",
      label: "Ventas",
      icon: TrendingUp,
      isActive: isActive("/admin/sales"),
    },
  ]

  return (
    <header className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 shadow-xl border-b border-slate-600">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-white/20">
              <Logo />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-lg lg:text-xl">Panel de Administración</h1>
              <p className="text-slate-300 text-sm">Gestiona tu negocio</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const IconComponent = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all duration-200 ${
                    link.isActive
                      ? "bg-white/20 text-white shadow-lg backdrop-blur-sm border border-white/30"
                      : "text-slate-300 hover:text-white hover:bg-white/10 hover:backdrop-blur-sm"
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  {link.label}
                </Link>
              )
            })}

            <div className="ml-4 pl-4 border-l border-slate-600">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-2.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                <Store className="w-5 h-5" />
                Ver Tienda
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-600">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const IconComponent = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`inline-flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      link.isActive
                        ? "bg-white/20 text-white shadow-lg backdrop-blur-sm border border-white/30"
                        : "text-slate-300 hover:text-white hover:bg-white/10 hover:backdrop-blur-sm"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                    {link.label}
                  </Link>
                )
              })}

              <div className="mt-4 pt-4 border-t border-slate-600">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 w-full justify-center"
                >
                  <Store className="w-5 h-5" />
                  Ver Tienda
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
