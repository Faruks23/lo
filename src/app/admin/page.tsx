import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';
import { hasAdminSession, isAdminConfigured } from '@/lib/admin-auth';

export const metadata: Metadata = {
  title: 'Admin | Proposal App',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const enabled =
    process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_ENABLE_LOCATION_TESTING === 'true';
  if (!enabled) notFound();

  if (await hasAdminSession()) return <AdminDashboard />;
  return <AdminLoginForm configured={isAdminConfigured()} />;
}