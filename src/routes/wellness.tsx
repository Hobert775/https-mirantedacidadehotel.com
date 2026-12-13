import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/hotel/detail-page';
import { pageHead } from '@/components/hotel/page-head';

export const Route = createFileRoute('/wellness')({ staticData: { sitemap: true }, head: () => pageHead('wellness'), component: Page });
function Page() { return <DetailPage kind="wellness"/>; }
