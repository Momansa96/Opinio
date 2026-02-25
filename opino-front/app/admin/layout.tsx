'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AdminSidebar } from '@/components/admin/admin-sidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginPage) {
      setAuthorized(true);
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    setAuthorized(true);
  }, [pathname, router, isLoginPage]);

  // Login page: no sidebar, no auth guard
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Waiting for auth check
  if (!authorized) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <AdminSidebar />

      {/* Main content area */}
      <div className="lg:pl-64">
        {/* Spacer for mobile header */}
        <div className="h-14 lg:h-0" />

        <main className="p-4 md:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
