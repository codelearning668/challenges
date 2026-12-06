import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/shared/Card'
import { Table } from '@/components/shared/Table'
import { RankBadge } from '@/components/shared/RankBadge'
import { formatDurationJson, parseLapTime } from '@/utils/format'
import type { ChallengeDetailResponse } from '@/types/challenge'

interface ChallengeHistoryProps {
    challenges: ChallengeDetailResponse[]
    isLoading: boolean
    username: string
    title?: string
}

export function ChallengeHistory({ challenges, isLoading, username, title = 'Challenge History' }: ChallengeHistoryProps) {
    const navigate = useNavigate()

    const historyRows = challenges.map((c) => {
        const myEntry = c.participants.find((p) => p.participantName === username)

        // Calculate place based on best lap time
        const withTimes = [...c.participants]
            .filter((p) => p.participantBestLapTime != null)
            .sort((a, b) => parseLapTime(a.participantBestLapTime!) - parseLapTime(b.participantBestLapTime!))

        const placeIndex = withTimes.findIndex((p) => p.participantName === username)

        return {
            challengeId: c.challengeId,
            place: placeIndex !== -1 ? placeIndex : null,
            name: `Challenge #${c.challengeId}`,
            track: c.trackName,
            car: `${c.carBrand} ${c.carName}`,
            time: myEntry?.participantBestLapTime ?? null,
        }
    }).sort((a, b) => (a.place ?? 99) - (b.place ?? 99))

    return (
        <Card className="!py-3"> {/* Reduced Card padding */}
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-3 px-1">
                {title}
            </h2>
            {isLoading ? (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">Loading...</p>
            ) : historyRows.length === 0 ? (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No challenges found.
                </p>
            ) : (
                // Increased max height to utilize more of the screen
                <div className="max-h-[600px] overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700">
                    <Table
                        dense
                        columns={[
                            {
                                key: 'place',
                                label: 'Place',
                                render: (v) => v !== null ? <RankBadge index={v} /> : <span className="text-gray-400">—</span>
                            },
                            {
                                key: 'name',
                                label: 'Challenge',
                                render: (v) => (
                                    <span className="font-medium text-primary-600 dark:text-primary-400 hover:underline">
                                        {v}
                                    </span>
                                )
                            },
                            { key: 'track', label: 'Track' },
                            { key: 'car', label: 'Car' },
                            {
                                key: 'time',
                                label: 'Time',
                                render: (v) => (
                                    <span className="font-mono font-medium text-gray-900 dark:text-gray-100">
                                        {formatDurationJson(v)}
                                    </span>
                                )
                            }
                        ]}
                        rows={historyRows}
                        onRowClick={(row) => navigate(`/challenges/${row.challengeId}`)}
                        emptyMessage="No history available"
                    />
                </div>
            )}
        </Card>
    )
}