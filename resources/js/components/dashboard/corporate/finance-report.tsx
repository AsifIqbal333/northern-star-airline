import StatCard from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function FinanceReport({ className }: { className?: string }) {
    return (
        <Card className={cn('mx-auto w-full rounded-lg bg-white shadow-sm', className)}>
            <CardHeader>
                <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">financial reports</CardTitle>
            </CardHeader>
            <CardContent className="">
                <div className="flex flex-wrap items-center gap-5">
                    <StatCard value="$5.3M" description="current quarter revnue" className="bg-theme-purple px-5" />
                    <StatCard value="$2.5M" description="expenses to date" className="bg-theme-orange px-5" />
                    <StatCard value="10%" description="net profit margin" className="bg-theme-green px-5" />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-5">
                    <DownloadReportCard title="Budget Report" />
                    <DownloadReportCard title="Annual Report" />
                    <DownloadReportCard title="Quarterly Report" />
                </div>
            </CardContent>
        </Card>
    );
}

function DownloadReportCard({ title }: { title: string }) {
    return (
        <div className="bg-theme-purple-light flex flex-col gap-3 rounded-lg p-4">
            <h3 className="text-sm font-medium">{title}</h3>
            <Button variant={'theme'} size={'sm'} className="px-10">
                Download PDF
            </Button>
        </div>
    );
}
