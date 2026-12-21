import { useQueries, useQuery } from '@tanstack/react-query'
import { Trophy } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useAuthStore } from '@/stores/useAuthStore'
import { challengeApi } from '@/services/api'
import { Card } from '@/components/shared/Card'
import { ChallengeHistory } from '@/components/profile/ChallengeHistory'
import { parseLapTime, isChallengeActive } from '@/utils/format'
import type { ChallengeDetailResponse, ChallengeSummaryResponse } from '@/types/challenge'

export function Profile() {
    const { username } = useParams()
    const currentUser = useAuthStore((s) => s.user)

    const targetUsername = username || currentUser?.username
    const isOwnProfile = !username || username === currentUser?.username

    const { data: listData, isLoading: listLoading } = useQuery({
        queryKey: ['challenges'],
        queryFn: () => challengeApi.search(),
    })

    const summaries: ChallengeSummaryResponse[] = listData?.data ?? []

    const detailQueries = useQueries({
        queries: summaries.map((s) => ({
            queryKey: ['challenge', s.challengeId] as const,
            queryFn: () => challengeApi.get(s.challengeId),
        })),
    })

    const detailsLoading = detailQueries.some((q) => q.isLoading)
    const isLoading = listLoading || detailsLoading

    const targetChallenges = detailQueries
        .map((q) => q.data?.data)
        .filter((c): c is ChallengeDetailResponse => {
            if (!c || !targetUsername) return false
            return (c.participants ?? []).some((p) => p.participantName === targetUsername)
        })

    const activeChallenges = targetChallenges.filter((c) => isChallengeActive(c.challengeEndDate))
    const closedChallenges = targetChallenges.filter((c) => !isChallengeActive(c.challengeEndDate))

    let goldCount = 0
    let silverCount = 0
    let bronzeCount = 0

    closedChallenges.forEach((c) => {
        const withTimes = [...c.participants]
            .filter((p) => p.participantBestLapTime != null)
            .sort((a, b) => parseLapTime(a.participantBestLapTime!) - parseLapTime(b.participantBestLapTime!))

        const placeIndex = withTimes.findIndex((p) => p.participantName === targetUsername)

        if (placeIndex === 0) goldCount++
        else if (placeIndex === 1) silverCount++
        else if (placeIndex === 2) bronzeCount++
    })

    if (!targetUsername) return null

    return (
        <div className="max-w-5xl mx-auto space-y-3">

            {/* Compact Header with Account Info inline */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {targetUsername}
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {isOwnProfile ? 'Profile & Stats' : 'Public Profile'}
                    </p>
                </div>
                {isOwnProfile && currentUser && (
                    <div className="flex items-center gap-3 mt-3 sm:mt-0">
                        <div className="flex gap-2">
                            {currentUser.authorities.map(role => (
                                <span key={role} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                                    {role}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Ultra Compact Trophy Section */}
            <Card className="!py-0 border-none shadow-none bg-transparent">
                <div className="grid grid-cols-3 divide-x divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    {/* Gold */}
                    <div className="flex items-center justify-center gap-3 py-3">
                        <Trophy className="w-6 h-6 text-yellow-500" />
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-xl font-extrabold text-gray-900 dark:text-gray-100 leading-none">
                                {isLoading ? '...' : goldCount}
                            </span>
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                1st
                            </span>
                        </div>
                    </div>

                    {/* Silver */}
                    <div className="flex items-center justify-center gap-3 py-3">
                        <Trophy className="w-6 h-6 text-gray-400" />
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-xl font-extrabold text-gray-900 dark:text-gray-100 leading-none">
                                {isLoading ? '...' : silverCount}
                            </span>
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                2nd
                            </span>
                        </div>
                    </div>

                    {/* Bronze */}
                    <div className="flex items-center justify-center gap-3 py-3">
                        <Trophy className="w-6 h-6 text-amber-700" />
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-xl font-extrabold text-gray-900 dark:text-gray-100 leading-none">
                                {isLoading ? '...' : bronzeCount}
                            </span>
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                3rd
                            </span>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Active Challenges */}
            {(!isLoading && activeChallenges.length > 0) && (
                <ChallengeHistory
                    title="Active Challenges"
                    challenges={activeChallenges}
                    isLoading={isLoading}
                    username={targetUsername}
                />
            )}

            {/* Challenge History */}
            <ChallengeHistory
                title="Challenge History"
                challenges={closedChallenges}
                isLoading={isLoading}
                username={targetUsername}
            />
        </div>
    )
}