import { CalendarClock, Trash2, UserPlus, UserMinus, Timer, Copy } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { toast } from '@/stores/useToastStore'

interface ChallengeActionsProps {
    isAdmin: boolean
    active: boolean
    editEndDate: boolean
    canRegister: boolean
    canQuit: boolean
    canEditLapTime: boolean
    onRegister: () => void
    onQuit: () => void
    onUpdateLapTime: () => void
    onBeginEditEndDate: () => void
    onDelete: () => void
    isRegistering: boolean
    isQuitting: boolean
    isDeleting: boolean
}

export function ChallengeActions({
                                     isAdmin,
                                     active,
                                     editEndDate,
                                     canRegister,
                                     canQuit,
                                     canEditLapTime,
                                     onRegister,
                                     onQuit,
                                     onUpdateLapTime,
                                     onBeginEditEndDate,
                                     onDelete,
                                     isRegistering,
                                     isQuitting,
                                     isDeleting,
                                 }: ChallengeActionsProps) {

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href)
        toast.success('Challenge link copied to clipboard!')
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">

            {/* LEFT SIDE - Copy Link */}
            <div>
                <Button variant="ghost" onClick={handleCopyLink} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Link
                </Button>
            </div>

            {/* RIGHT SIDE - Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2">
                {canRegister && (
                    <Button onClick={onRegister} isLoading={isRegistering}>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Register me
                    </Button>
                )}
                {canQuit && (
                    <Button variant="secondary" onClick={onQuit} isLoading={isQuitting}>
                        <UserMinus className="w-4 h-4 mr-2" />
                        Quit challenge
                    </Button>
                )}
                {canEditLapTime && (
                    <Button variant="secondary" onClick={onUpdateLapTime}>
                        <Timer className="w-4 h-4 mr-2" />
                        Update my lap time
                    </Button>
                )}

                {isAdmin && active && !editEndDate && (
                    <Button variant="secondary" onClick={onBeginEditEndDate}>
                        <CalendarClock className="w-4 h-4 mr-2" />
                        Update end date
                    </Button>
                )}
                {isAdmin && active && (
                    <Button variant="danger" onClick={onDelete} isLoading={isDeleting}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete challenge
                    </Button>
                )}
            </div>
        </div>
    )
}