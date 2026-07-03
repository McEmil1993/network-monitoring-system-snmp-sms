import { Outlet } from 'react-router-dom'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { Sidebar } from '@/components/layout/Sidebar'
import { AuditTracker } from '@/features/audit/AuditTracker'

export function MainLayout() {
  return (
    <div className="h-screen overflow-hidden bg-[#dfe5ec]">
      <div className="flex h-screen w-full">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col lg:pl-[260px]">
          <AuditTracker />
          <Navbar />
          <main className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5 lg:px-6">
            <div className="flex w-full flex-col gap-6">
              <Outlet />
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}
