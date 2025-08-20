'use client';

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { usePathname, useRouter } from 'next/navigation';

export const useProtectedRoute = () => {
  const { token,loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const publicRoutes = ['/', '/login', '/register'];

  useEffect(() => {
    if (loading) return; 

    if (!token && !publicRoutes.includes(pathname)) {
      // router.replace('/login');
    }
  }, [token, loading, pathname, router]);

};

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useProtectedRoute(); 

  return <>{children}</>;
}
