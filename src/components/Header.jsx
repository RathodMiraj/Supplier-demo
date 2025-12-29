import { Bell, Search, Menu } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { useLocation } from "react-router-dom"

export default function Header({ onMenuClick, isCollapsed = false, onToggleCollapse, isMobile = false }) {
  const location = useLocation()

  // Get page title from pathname
  const getPageTitle = () => {
    const path = location.pathname
    if (path === "/") return "Dashboard"
    if (path.startsWith("/suppliers")) return "Suppliers"
    if (path.startsWith("/customers")) return "Customers"
    if (path.startsWith("/inventory")) return "Inventory"
    if (path.startsWith("/orders")) return "Orders"
    if (path.startsWith("/reports")) return "Reports"
    if (path.startsWith("/settings")) return "Settings"
    return "Dashboard"
  }

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          {/* Menu icon for mobile (always) or desktop (when collapsed) */}
          {(isMobile || isCollapsed) && (
            <Button
              variant="ghost"
              size="icon"
              onClick={isMobile ? onMenuClick : onToggleCollapse}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          )}
          <div className="text-sm font-medium text-muted-foreground">
            {getPageTitle()}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 flex-1 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search items, suppliers, customers..."
                className="pl-9 w-full"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

