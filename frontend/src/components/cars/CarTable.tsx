import { Pencil, Check, X } from 'lucide-react'
import { Card } from '@/components/shared/Card'
import { Table } from '@/components/shared/Table'
import { DlcBadge } from '@/components/shared/DlcBadge'
import { formatNumber } from '@/utils/format'
import type { CarDetailResponse, WheelDrive } from '@/types/car'

export interface CarEditForm {
    brand: string
    name: string
    hp: string
    torque: string
    drive: WheelDrive | ''
    fromDlc: boolean
}

export const inlineInputCls =
    'w-full px-2 py-1 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500'

interface CarTableProps {
    items: CarDetailResponse[]
    isAdmin: boolean
    editingId: number | null
    form: CarEditForm | null
    onFormChange: (form: CarEditForm) => void
    onBeginEdit: (car: CarDetailResponse) => void
    onCancelEdit: () => void
    onSave: (id: number) => void
    onRowClick: (car: CarDetailResponse) => void
    isSaving: boolean
}

export function CarTable({
                             items,
                             isAdmin,
                             editingId,
                             form,
                             onFormChange,
                             onBeginEdit,
                             onCancelEdit,
                             onSave,
                             onRowClick,
                             isSaving,
                         }: CarTableProps) {
    const isEditing = (id: number) => editingId === id

    return (
        <Card>
            <Table<CarDetailResponse>
                columns={[
                    {
                        key: 'brand',
                        label: 'Brand',
                        sortable: true,
                        render: (v, row) =>
                            isEditing(row.id) && form ? (
                                <input
                                    className={inlineInputCls}
                                    value={form.brand}
                                    onChange={(e) => onFormChange({ ...form, brand: e.target.value })}
                                    onClick={(e) => e.stopPropagation()}
                                />
                            ) : (
                                v
                            ),
                    },
                    {
                        key: 'name',
                        label: 'Name',
                        sortable: true,
                        render: (v, row) =>
                            isEditing(row.id) && form ? (
                                <input
                                    className={inlineInputCls}
                                    value={form.name}
                                    onChange={(e) => onFormChange({ ...form, name: e.target.value })}
                                    onClick={(e) => e.stopPropagation()}
                                />
                            ) : (
                                v
                            ),
                    },
                    {
                        key: 'simulatorName',
                        label: 'Simulator',
                        sortable: true,
                        render: (v) => v ?? '—',
                    },
                    {
                        key: 'horsePower',
                        label: 'Horsepower',
                        sortable: true,
                        render: (v, row) =>
                            isEditing(row.id) && form ? (
                                <input
                                    className={inlineInputCls}
                                    type="number"
                                    min={0}
                                    value={form.hp}
                                    onChange={(e) => onFormChange({ ...form, hp: e.target.value })}
                                    onClick={(e) => e.stopPropagation()}
                                />
                            ) : v != null ? (
                                `${formatNumber(v)} hp`
                            ) : (
                                '—'
                            ),
                    },
                    {
                        key: 'torque',
                        label: 'Torque',
                        sortable: true,
                        render: (v, row) =>
                            isEditing(row.id) && form ? (
                                <input
                                    className={inlineInputCls}
                                    type="number"
                                    min={0}
                                    value={form.torque}
                                    onChange={(e) => onFormChange({ ...form, torque: e.target.value })}
                                    onClick={(e) => e.stopPropagation()}
                                />
                            ) : v != null ? (
                                `${formatNumber(v)} Nm`
                            ) : (
                                '—'
                            ),
                    },
                    {
                        key: 'wheelDrive',
                        label: 'Drive',
                        sortable: true,
                        render: (v, row) =>
                            isEditing(row.id) && form ? (
                                <select
                                    className={inlineInputCls}
                                    value={form.drive}
                                    onChange={(e) =>
                                        onFormChange({ ...form, drive: e.target.value as WheelDrive | '' })
                                    }
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <option value="">—</option>
                                    <option value="FRONT">FRONT</option>
                                    <option value="REAR">REAR</option>
                                    <option value="ALL">ALL</option>
                                </select>
                            ) : (
                                v ?? '—'
                            ),
                    },
                    {
                        key: 'fromDlc',
                        label: 'Availability',
                        sortable: true,
                        render: (v, row) =>
                            isEditing(row.id) && form ? (
                                <select
                                    className={inlineInputCls}
                                    value={form.fromDlc ? 'true' : 'false'}
                                    onChange={(e) =>
                                        onFormChange({ ...form, fromDlc: e.target.value === 'true' })
                                    }
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <option value="false">Base</option>
                                    <option value="true">DLC</option>
                                </select>
                            ) : (
                                <DlcBadge value={!!v} showBase />
                            ),
                    },
                    ...(isAdmin
                        ? [
                            {
                                key: 'actions',
                                label: '',
                                render: (_: unknown, row: CarDetailResponse) =>
                                    isEditing(row.id) ? (
                                        <div className="flex items-center justify-end gap-1">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    onSave(row.id)
                                                }}
                                                disabled={isSaving}
                                                className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 disabled:opacity-50"
                                                aria-label="Save"
                                            >
                                                <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    onCancelEdit()
                                                }}
                                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                                aria-label="Cancel"
                                            >
                                                <X className="w-4 h-4 text-gray-500" />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-end">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    onBeginEdit(row)
                                                }}
                                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                                aria-label="Edit"
                                            >
                                                <Pencil className="w-4 h-4 text-gray-500" />
                                            </button>
                                        </div>
                                    ),
                            },
                        ]
                        : []),
                ]}
                rows={items}
                onRowClick={onRowClick}
                emptyMessage="No cars found"
            />
        </Card>
    )
}