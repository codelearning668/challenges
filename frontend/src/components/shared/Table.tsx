import { useState, useMemo } from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface TableProps<T> {
    columns: Array<{
        key: keyof T | string
        label: string
        sortable?: boolean
        /** `index` is the row's position in the rendered list (0-based). */
        render?: (value: any, row: T, index: number) => React.ReactNode
    }>
    rows: T[]
    onRowClick?: (row: T) => void
    emptyMessage?: string
    className?: string
    /** Reduces vertical padding to fit more rows */
    dense?: boolean
}

export function Table<T>({
                             columns,
                             rows,
                             onRowClick,
                             emptyMessage = 'No data available',
                             className,
                             dense = false,
                         }: TableProps<T>) {
    const [sortKey, setSortKey] = useState<string | null>(null)
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

    const handleSort = (key: string) => {
        if (sortKey === key) {
            setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
        } else {
            setSortKey(key)
            setSortDir('asc')
        }
    }

    const sortedRows = useMemo(() => {
        if (!sortKey) return rows
        return [...rows].sort((a, b) => {
            const aVal = a[sortKey as keyof T]
            const bVal = b[sortKey as keyof T]

            if (aVal == null) return 1
            if (bVal == null) return -1

            if (typeof aVal === 'string' && typeof bVal === 'string') {
                const cmp = aVal.localeCompare(bVal)
                return sortDir === 'asc' ? cmp : -cmp
            }

            if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
            if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
            return 0
        })
    }, [rows, sortKey, sortDir])

    const thPadding = dense ? 'px-4 py-2' : 'px-6 py-3'
    const tdPadding = dense ? 'px-4 py-2' : 'px-6 py-4'

    if (rows.length === 0) {
        return (
            <div className={cn('text-center py-8 text-gray-500 dark:text-gray-400', className)}>
                {emptyMessage}
            </div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10 shadow-sm">
                <tr>
                    {columns.map((column) => (
                        <th
                            key={String(column.key)}
                            onClick={() => column.sortable && handleSort(String(column.key))}
                            className={cn(
                                "text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-gray-800",
                                thPadding,
                                column.sortable && "cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 select-none group transition-colors"
                            )}
                        >
                            <div className="flex items-center gap-1.5">
                                {column.label}
                                {column.sortable && (
                                    <span className="text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300">
                            {sortKey === column.key ? (
                                sortDir === 'asc' ? <ArrowUp className="w-3.5 h-3.5" /> : <ArrowDown className="w-3.5 h-3.5" />
                            ) : (
                                <ArrowUpDown className="w-3.5 h-3.5 opacity-50" />
                            )}
                        </span>
                                )}
                            </div>
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {sortedRows.map((row, index) => (
                    <tr
                        key={index}
                        onClick={() => onRowClick?.(row)}
                        className={onRowClick ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700' : ''}
                    >
                        {columns.map((column) => (
                            <td
                                key={String(column.key)}
                                className={cn("whitespace-nowrap text-sm text-gray-900 dark:text-gray-100", tdPadding)}
                            >
                                {column.render
                                    ? column.render(row[column.key as keyof typeof row], row, index)
                                    : String(row[column.key as keyof typeof row])}
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}