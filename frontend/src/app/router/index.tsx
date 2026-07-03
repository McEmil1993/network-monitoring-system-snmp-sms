import { createBrowserRouter } from 'react-router-dom'

import { MainLayout } from '@/components/layout/MainLayout'
import { AuthGuard } from '@/features/auth/components/AuthGuard'
import { AuditLogsPage } from '@/pages/audit/AuditLogsPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { AlertsPage } from '@/pages/alerts/AlertsPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { DevicesPage } from '@/pages/devices/DevicesPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ReportsPage } from '@/pages/reports/ReportsPage'
import { SystemConfigPage } from '@/pages/settings/SystemConfigPage'
import { SmsLogsPage } from '@/pages/sms/SmsLogsPage'
import { UsersPage } from '@/pages/users/UsersPage'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <AuthGuard />,
    children: [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: '/devices',
            element: <DevicesPage />,
          },
          {
            path: '/users',
            element: <UsersPage />,
          },
          {
            path: '/alerts',
            element: <AlertsPage />,
          },
          {
            path: '/audit-logs',
            element: <AuditLogsPage />,
          },
          {
            path: '/reports',
            element: <ReportsPage />,
          },
          {
            path: '/system-config',
            element: <SystemConfigPage />,
          },
          {
            path: '/sms-logs',
            element: <SmsLogsPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
