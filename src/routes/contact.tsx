import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/hotel/detail-page';
import { pageHead } from '@/components/hotel/page-head';

export const Route = createFileRoute('/contact')({ staticData: { sitemap: true }, head: () => pageHead('contact'), component: Page });
function Page() { return <DetailPage kind="contact"/>; }
