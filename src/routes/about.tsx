import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/hotel/detail-page';
import { pageHead } from '@/components/hotel/page-head';

export const Route = createFileRoute('/about')({ staticData: { sitemap: true }, head: () => pageHead('about'), component: Page });
function Page() { return <DetailPage kind="about"/>; }
