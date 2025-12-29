import { Link, useLocation } from "react-router-dom"
import { cn } from "../lib/utils"
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  Package,
  ShoppingCart,
  FileText,
  ChevronRight,
  HelpCircle,
  MessageSquare,
  User,
  Menu
} from "lucide-react"
import logo from "../assets/logo.png"
import * as React from "react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    title: "Inventory",
    icon: Package,
    path: "/inventory",
    hasSubmenu: true,
    submenu: [
      { title: "Items", path: "/inventory/items" },
      { title: "Categories", path: "/inventory/categories" },
      { title: "Stock", path: "/inventory/stock" },
    ]
  },
  {
    title: "Orders",
    icon: ShoppingCart,
    path: "/orders",
    hasSubmenu: true,
    submenu: [
      { title: "Purchase Orders", path: "/orders/purchase" },
      { title: "Sales Orders", path: "/orders/sales" },
    ]
  },
  {
    title: "Reports",
    icon: FileText,
    path: "/reports",
    hasSubmenu: true,
    submenu: [
      { title: "Sales Report", path: "/reports/sales" },
      { title: "Inventory Report", path: "/reports/inventory" },
      { title: "Financial Report", path: "/reports/financial" },
    ]
  },
  {
    title: "Customers",
    icon: Users,
    path: "/customers",
  },
  {
    title: "Suppliers",
    icon: Package,
    path: "/suppliers",
  },
  {
    title: "Setting",
    icon: Settings,
    path: "/settings",
  },
]

export default function Sidebar({ isCollapsed = false, onToggleCollapse, isMobile = false, onClose }) {
  const location = useLocation()
  const [openMenus, setOpenMenus] = React.useState([])

  const toggleMenu = (title ) => { 
    setOpenMenus(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    )
  }

  return (
    <div className={cn(
      "flex h-screen flex-col border-r bg-sidebar transition-all duration-300",
      isCollapsed ? "w-16" : "w-64",
      isMobile ? "fixed left-0 top-0 z-50" : "relative"
    )}>
      <div className="flex h-16 items-center border-b px-6 justify-center">
        {!isCollapsed && (
          <img src={logo} alt="logo" className="h-10 w-[150px] object-contain" />
        )}
        {isCollapsed && (
          <Menu className="h-6 w-6" />
        )}
      </div>
      <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path || 
            (item.submenu && item.submenu.some(sub => location.pathname === sub.path))
          const isOpen = openMenus.includes(item.title)
          
          if (item.hasSubmenu && item.submenu) {
            // Don't show submenu when collapsed
            if (isCollapsed) {
              return (
                <div
                  key={item.path}
                  className={cn(
                    "flex w-full items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                  )}
                  title={item.title}
                >
                  <Icon className="h-5 w-5" />
                </div>
              )
            }
            
            return (
              <Collapsible
                key={item.path}
                open={isOpen}
                onOpenChange={() => toggleMenu(item.title)}
              >
                <CollapsibleTrigger
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    <span>{item.title}</span>
                  </div>
                  <ChevronRight className={cn(
                    "h-4 w-4 transition-transform",
                    isOpen && "rotate-90"
                  )} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-8 space-y-1 mt-1">
                  {item.submenu.map((subItem) => {
                    const isSubActive = location.pathname === subItem.path
                    return (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        onClick={isMobile ? onClose : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          isSubActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                        )}
                      >
                        <span>{subItem.title}</span>
                      </Link>
                    )
                  })}
                </CollapsibleContent>
              </Collapsible>
            )
          }
          
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={isMobile ? onClose : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )}
              title={isCollapsed ? item.title : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!isCollapsed && <span>{item.title}</span>}
            </Link>
          )
        })}
      </nav>
      <div className="border-t p-4 space-y-2">
        {!isCollapsed && (
          <>
            <Link
              to="/feedback"
              onClick={isMobile ? onClose : undefined}
              className="flex items-center gap-2 text-sm text-sidebar-foreground hover:text-sidebar-accent-foreground"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Give feedback</span>
            </Link>
            <Link
              to="/help"
              onClick={isMobile ? onClose : undefined}
              className="flex items-center gap-2 text-sm text-sidebar-foreground hover:text-sidebar-accent-foreground"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Help</span>
            </Link>
          </>
        )}
        <div className={cn(
          "flex items-center pt-2 border-t",
          isCollapsed ? "justify-center" : "gap-3"
        )}>
          <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center shrink-0">
            <User className="h-4 w-4" />
          </div>
          {!isCollapsed && (
            <>
              <div className="flex-1">
                <p className="text-sm font-medium text-sidebar-foreground">Arnald Winner</p>
              </div>
              <ChevronRight className="h-4 w-4 text-sidebar-foreground" />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

