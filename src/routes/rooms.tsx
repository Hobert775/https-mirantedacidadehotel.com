import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/hotel/detail-page';
import { pageHead } from '@/components/hotel/page-head';

export const Route = createFileRoute('/rooms')({ staticData: { sitemap: true }, head: () => pageHead('rooms'), component: Page });
function Page() { return <DetailPage kind="rooms"/>; }
