import { createFileRoute } from '@tanstack/react-router';
import { AdminConsole } from '@/components/hotel/admin-console';
import { HOTEL_NAME } from '@/components/hotel/hotel-context';

export const Route = createFileRoute('/admin')({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: `Admin | ${HOTEL_NAME}` },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  return <AdminConsole />;
}
