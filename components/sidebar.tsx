'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, Package, Warehouse, FileText, User, Users, LogOut, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'

export function Sidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrollingDown, setIsScrollingDown] = useState(false)

  useEffect(() => {
    let lastScrollTop = 0

    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrollingDown(scrollTop > 10)
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: 'Logout?',
      text: 'Are you sure you want to logout?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#000000',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, logout'
    })

    if (result.isConfirmed) {
      await signOut(auth)
      await Swal.fire({
        title: 'Logged Out!',
        text: 'You have been logged out successfully',
        icon: 'success',
        confirmButtonColor: '#000000'
      })
      router.push('/login')
    }
  }

  const navItems = [
    { label: 'Dashboard', href: '/', icon: LayoutDashboard },
    { label: 'Products', href: '/products', icon: Package },
    { label: 'Stock', href: '/stock', icon: Warehouse },
    { label: 'Invoices', href: '/invoices', icon: FileText },
    { label: 'Customers', href: '/customers', icon: Users },
    { label: 'Profile', href: '/profile', icon: User },
  ]

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`md:hidden fixed top-4 left-4 z-50 p-2 hover:bg-gray-100 rounded-lg bg-white border border-gray-200 transition-all duration-300 ${
          isScrollingDown ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        style={{ position: 'fixed', top: '16px', left: '16px' }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <aside className={`fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 z-30 ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-black">Next ERP</h1>
          <p className="text-xs text-gray-600 mt-1">Business Management</p>
        </div>
        
        <nav className="space-y-2 px-4 py-6 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  className={`w-full justify-start gap-3 text-base transition-all duration-300 ${
                    isActive
                      ? 'bg-black text-white hover:bg-gray-900'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full justify-start gap-2 text-gray-700 border-gray-300 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </aside>

      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
