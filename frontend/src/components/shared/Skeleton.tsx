import { cn } from '@/components/shared/Card'

export function Skeleton({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'animate-pulse rounded-md bg-gray-200 dark:bg-gray-700',
                className
            )}
        />
    )
}

export function SkeletonTable({ rows = 5, cols = 5, dense = false }: { rows?: number, cols?: number, dense?: boolean }) {
    // Match the exact padding of the Table component
    const thPadding = dense ? 'px-4 py-2' : 'px-6 py-3'
    const tdPadding = dense ? 'px-4 py-2' : 'px-6 py-4'

    return (
        <div className="overflow-x-auto w-full">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                    {Array.from({ length: cols }).map((_, i) => (
                        <th key={i} className={cn("text-left", thPadding)}>
                            <Skeleton className="h-4 w-20" />
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {Array.from({ length: rows }).map((_, r) => (
                    <tr key={r}>
                        {Array.from({ length: cols }).map((_, c) => (
                            <td key={c} className={cn("whitespace-nowrap", tdPadding)}>
                                {/* Mix of widths to make it look like real data */}
                                <Skeleton className={cn("h-5", c === 0 ? "w-16" : c === 1 ? "w-32" : "w-24")} />
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}

export function SkeletonGrid({ items = 15 }: { items?: number }) {
    return (
        // Match the exact grid layout of CarGrid / TrackGrid
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {Array.from({ length: items }).map((_, i) => (
                // Match the exact wrapper of MediaCard
                <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                    {/* Image area (compact mode uses h-28) */}
                    <Skeleton className="w-full h-28 rounded-none" />

                    {/* Text area (matches p-2.5 from MediaCard compact) */}
                    <div className="p-2.5 space-y-2">
                        <div className="flex justify-between items-center">
                            <Skeleton className="h-3 w-1/3" />
                            <Skeleton className="h-3 w-1/3" />
                        </div>
                        <div className="space-y-1.5 pt-1">
                            <div className="flex justify-between">
                                <Skeleton className="h-3 w-8" />
                                <Skeleton className="h-3 w-12" />
                            </div>
                            <div className="flex justify-between">
                                <Skeleton className="h-3 w-10" />
                                <Skeleton className="h-3 w-16" />
                            </div>
                            <div className="flex justify-between">
                                <Skeleton className="h-3 w-8" />
                                <Skeleton className="h-3 w-10" />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}