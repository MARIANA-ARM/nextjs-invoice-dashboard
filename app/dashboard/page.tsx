import { Suspense } from "react";
import LatestInvoices from "../ui/dashboard/latest-invoices";
import RevenueChart from "../ui/dashboard/revenue-chart";
import { lusitana } from "../ui/fonts";
import { LatestInvoicesSkeleton, RevenueChartSkeleton, CardsSkeleton } from "../ui/skeletons";
import CardWrapper from '@/app/ui/dashboard/cards';

// file system routing
export default async function Page() {
return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Suspense fallback={<CardsSkeleton/>}>
        <CardWrapper/>
        </Suspense>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        {/* There are two ways you implement streaming in Next.js: <Suspense> or loading.tsx */}
        <Suspense fallback={<RevenueChartSkeleton/>}>
        <RevenueChart />
        </Suspense>
        <Suspense fallback={<LatestInvoicesSkeleton/>}>
        <LatestInvoices />
        </Suspense>
      </div>
    </main>
  );
}