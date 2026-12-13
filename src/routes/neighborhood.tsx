import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/hotel/detail-page';
import { pageHead } from '@/components/hotel/page-head';

export const Route = createFileRoute('/neighborhood')({ staticData: { sitemap: true }, head: () => pageHead('neighborhood'), component: Page });
function Page() { return <DetailPage kind="neighborhood"/>; }
