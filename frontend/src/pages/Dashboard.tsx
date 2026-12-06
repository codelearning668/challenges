import { usePermissions } from '@/hooks/usePermissions'
import { ParticipantDashboard } from './dashboard/ParticipantDashboard'
import { AdminDashboard } from './dashboard/AdminDashboard'
import { GuestDashboard } from '@/components/dashboard/GuestDashboard'

export function Dashboard() {
    const { isAdmin, isParticipant, isAuthenticated } = usePermissions()

    // 1. Not logged in -> Guest page
    if (!isAuthenticated) {
        return <GuestDashboard />
    }

    // 2. Has both roles -> Show both dashboards
    if (isAdmin && isParticipant) {
        return (
            <div className="space-y-12 pb-12">
                <ParticipantDashboard />
                <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
                    <AdminDashboard />
                </div>
            </div>
        )
    }

    // 3. Has only one role
    if (isAdmin) return <AdminDashboard />
    return <ParticipantDashboard />
}