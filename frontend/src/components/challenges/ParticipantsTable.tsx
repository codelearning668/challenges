import { Check, Pencil, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Table } from '@/components/shared/Table'
import { RankBadge } from '@/components/shared/RankBadge'
import { formatDurationJson, formatGap, parseLapTime } from '@/utils/format'
import type { ParticipantDetailResponse } from '@/types/challenge'

interface ParticipantsTableProps {
    participants: ParticipantDetailResponse[]
    isAdmin: boolean
    editingParticipant: string | null
    draftLapTime: string
    onDraftLapTimeChange: (value: string) => void
    onBeginEditLapTime: (participant: ParticipantDetailResponse) => void
    onCancelEditLapTime: () => void
    onSaveLapTime: (participantName: string) => void
    onClearLapTime: (participantName: string) => void
    isSavingLapTime: boolean
    onViewTimeline: (participant: ParticipantDetailResponse) => void
}

const inlineInputCls =
    'w-full px-2 py-1 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500'

interface RowWithGaps {
    participant: ParticipantDetailResponse
    gapToLeader: number | null
    interval: number | null
}

export function ParticipantsTable({
                                      participants,
                                      isAdmin,
                                      editingParticipant,
                                      draftLapTime,
                                      onDraftLapTimeChange,
                                      onBeginEditLapTime,
                                      onCancelEditLapTime,
                                      onSaveLapTime,
                                      onClearLapTime,
                                      isSavingLapTime,
                                      onViewTimeline,
                                  }: ParticipantsTableProps) {
    const leaderTime = participants[0]?.participantBestLapTime ?? null

    const rowsWithGaps: RowWithGaps[] = participants.map((p, i) => {
        const seconds = p.participantBestLapTime ? parseLapTime(p.participantBestLapTime) : null
        const leaderSeconds = leaderTime ? parseLapTime(leaderTime) : null

        const gapToLeader =
            i > 0 && seconds != null && leaderSeconds != null ? seconds - leaderSeconds : null

        let interval: number | null = null
        if (i > 0 && seconds != null) {
            for (let j = i - 1; j >= 0; j--) {
                const aheadTime = participants[j].participantBestLapTime
                if (aheadTime) {
                    const aheadSeconds = parseLapTime(aheadTime)
                    if (Number.isFinite(aheadSeconds)) {
                        interval = seconds - aheadSeconds
                        break
                    }
                }
            }
        }

        return { participant: p, gapToLeader, interval }
    })

    return (
        <>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Participants
                </h2>
                <span className="text-xs text-gray-500 dark:text-gray-400">
          sorted by best lap
        </span>
            </div>

            <Table<RowWithGaps>
                columns={[
                    {
                        key: 'rank',
                        label: '#',
                        render: (_v, _row, index) => <RankBadge index={index} />,
                    },
                    {
                        key: 'participant',
                        label: 'Participant',
                        render: (_v, row) => (
                            <Link
                                to={`/profile/${row.participant.participantName}`}
                                onClick={(e) => e.stopPropagation()}
                                className="font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 hover:underline transition-colors"
                            >
                                {row.participant.participantName}
                            </Link>
                        ),
                    },
                    {
                        key: 'bestLap',
                        label: 'Best Lap',
                        render: (_v, row) => {
                            if (isAdmin && editingParticipant === row.participant.participantName) {
                                return (
                                    <input
                                        type="text"
                                        autoFocus
                                        value={draftLapTime}
                                        onChange={(e) => onDraftLapTimeChange(e.target.value)}
                                        placeholder="1:22.555"
                                        className={inlineInputCls}
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                )
                            }
                            return formatDurationJson(row.participant.participantBestLapTime)
                        },
                    },
                    {
                        key: 'leader',
                        label: 'Leader',
                        render: (_v, row) => (
                            <span className="tabular-nums text-gray-600 dark:text-gray-300">
                {formatGap(row.gapToLeader)}
              </span>
                        ),
                    },
                    {
                        key: 'interval',
                        label: 'Interval',
                        render: (_v, row) => (
                            <span className="tabular-nums text-gray-600 dark:text-gray-300">
                {formatGap(row.interval)}
              </span>
                        ),
                    },
                    ...(isAdmin
                        ? [
                            {
                                key: 'actions',
                                label: '',
                                render: (_: unknown, row: RowWithGaps) => {
                                    const isEditingThis =
                                        editingParticipant === row.participant.participantName
                                    if (isEditingThis) {
                                        return (
                                            <div className="flex items-center justify-end gap-1">
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        onSaveLapTime(row.participant.participantName)
                                                    }}
                                                    disabled={isSavingLapTime}
                                                    className="p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 disabled:opacity-50"
                                                    aria-label="Save lap time"
                                                >
                                                    <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        onCancelEditLapTime()
                                                    }}
                                                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                                    aria-label="Cancel"
                                                >
                                                    <X className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </div>
                                        )
                                    }
                                    return (
                                        <div className="flex items-center justify-end gap-1">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    onBeginEditLapTime(row.participant)
                                                }}
                                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                                aria-label="Edit lap time"
                                                title="Edit lap time"
                                            >
                                                <Pencil className="w-4 h-4 text-gray-500" />
                                            </button>
                                            {row.participant.participantBestLapTime != null && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        onClearLapTime(row.participant.participantName)
                                                    }}
                                                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                                                    aria-label="Clear lap time"
                                                    title="Clear lap time"
                                                >
                                                    <Trash2 className="w-4 h-4 text-red-500" />
                                                </button>
                                            )}
                                        </div>
                                    )
                                },
                            },
                        ]
                        : []),
                ]}
                rows={rowsWithGaps}
                onRowClick={(row) => onViewTimeline(row.participant)}
                emptyMessage="No participants yet"
            />
        </>
    )
}