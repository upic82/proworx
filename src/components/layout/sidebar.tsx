'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Building2, 
  FolderOpen, 
  FileText, 
  ShoppingCart,
  Settings
} from 'lucide-react'

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/material-jasa', label: 'Material & Jasa', icon: Package },
  { href: '/vendor', label: 'Vendor', icon: Building2 },
  { href: '/customer', label: 'Customer', icon: Users },
  { href: '/project', label: 'Project', icon: FolderOpen },
  { href: '/work-order', label: 'Work Order', icon: FileText },
  { href: '/dkmj', label: 'DKMJ', icon: ShoppingCart },
  { href: '/settings', label: 'Pengaturan', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 border-r border-slate-700">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold text-blue-400">Supply Chain System</h1>
        <p className="text-xs text-slate-400 mt-1">Admin Dashboard</p>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                    isActive 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}