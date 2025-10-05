"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FolderKanban, Search, FileText, Settings } from "lucide-react"

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/cases", icon: FolderKanban, label: "Cases" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/reports", icon: FileText, label: "Reports" },
  { href: "/settings", icon: Settings, label: "Settings" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 flex-col border-r border-border/50 p-4 hidden lg:flex">
      {/* The gap class has been reduced from gap-2.5 to gap-1.5 */}
      <div className="flex items-center gap-0.2 p-2 mb-6">
        <Image
          src="/newlogo.png"
          alt="ProbeAI Logo"
          width={100}
          height={100}
          className="object-contain"
        />
        <h1 className="text-xl font-bold">ProbeAI</h1>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}