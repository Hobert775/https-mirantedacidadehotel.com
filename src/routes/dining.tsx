import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/hotel/detail-page';
import { pageHead } from '@/components/hotel/page-head';

export const Route = createFileRoute('/dining')({ staticData: { sitemap: true }, head: () => pageHead('dining'), component: Page });
function Page() { return <DetailPage kind="dining"/>; }
