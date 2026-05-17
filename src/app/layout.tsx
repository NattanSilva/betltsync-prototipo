"use client"

import * as React from "react"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Sidebar } from "@/components/Sidebar"
import { Header } from "@/components/Header"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

function getPageTitle(pathname: string): string {
  const titles: Record<string, string> = {
    "/": "Dashboard",
    "/alunos": "Alunos",
    "/mensalidades": "Mensalidades",
    "/treinos": "Treinos",
    "/agenda": "Agenda",
    "/financeiro": "Financeiro",
    "/configuracoes": "Configurações",
  }
  return titles[pathname] || "BeltSync"
}

function getTabTitle(pathname: string): string {
  const pageTitle = getPageTitle(pathname)
  return pageTitle === "BeltSync" ? "BeltSync" : `BeltSync - ${pageTitle}`
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [pathname, setPathname] = React.useState("/")

  React.useEffect(() => {
    setPathname(window.location.pathname)
    document.title = getTabTitle(window.location.pathname)
    const handleRouteChange = () => {
      setPathname(window.location.pathname)
      document.title = getTabTitle(window.location.pathname)
    }
    window.addEventListener("popstate", handleRouteChange)
    return () => window.removeEventListener("popstate", handleRouteChange)
  }, [])

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="min-h-screen bg-background">
            <Sidebar
              collapsed={collapsed}
              onToggle={() => setCollapsed(!collapsed)}
              mobileOpen={mobileOpen}
              onMobileClose={() => setMobileOpen(false)}
            />
            <div className={`transition-all duration-300 ease-in-out ${collapsed ? "lg:pl-16" : "lg:pl-60"}`}>
              <Header
                onMenuClick={() => setMobileOpen(true)}
                title={getPageTitle(pathname)}
              />
              <main className="flex-1 p-4 lg:p-6">
                {children}
              </main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
