import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/hotel/detail-page';
import { pageHead } from '@/components/hotel/page-head';

export const Route = createFileRoute('/book')({ staticData: { sitemap: true }, head: () => pageHead('book'), component: Page });
function Page() { return <DetailPage kind="book"/>; }
