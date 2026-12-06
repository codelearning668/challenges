import { useEffect, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Bell, Save, Mail } from 'lucide-react'
import { notificationApi, userApi } from '@/services/api'
import { useAuthStore } from '@/stores/useAuthStore'
import { Card } from '@/components/shared/Card'
import { Button } from '@/components/shared/Button'
import { Input } from '@/components/shared/Input'
import { toast } from '@/stores/useToastStore'

export function Settings() {
    const queryClient = useQueryClient()
    const user = useAuthStore((s) => s.user)
    const updateUserEmail = useAuthStore((s) => s.updateUserEmail)

    // --- Email State ---
    const [email, setEmail] = useState(user?.emailAddress ?? '')

    // --- Notification State ---
    const [notifyCreated, setNotifyCreated] = useState(false)
    const [notifyClosed, setNotifyClosed] = useState(false)

    const { data, isLoading } = useQuery({
        queryKey: ['notification-config'],
        queryFn: () => notificationApi.getConfig(),
    })

    // Sync notification state with fetched data
    useEffect(() => {
        if (data?.data) {
            setNotifyCreated(data.data.notifyOnChallengeCreated)
            setNotifyClosed(data.data.notifyOnChallengeClosed)
        }
    }, [data])

    // --- Mutations ---
    const emailMutation = useMutation({
        mutationFn: async (newEmail: string) => {
            // Backend expects null, not empty string
            const payload = newEmail.trim() === '' ? null : newEmail.trim()
            await userApi.updateEmail(payload)
            return payload
        },
        onSuccess: (payload) => {
            updateUserEmail(payload)
            toast.success('Email address updated')
        },
    })

    const notificationMutation = useMutation({
        mutationFn: () => notificationApi.updateConfig({
            notifyOnChallengeCreated: notifyCreated,
            notifyOnChallengeClosed: notifyClosed,
        }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notification-config'] })
            toast.success('Notification settings saved')
        },
    })

    if (isLoading) {
        return <div className="text-center py-12">Loading settings...</div>
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Settings
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Manage your account and application preferences
                </p>
            </div>

            {/* Account / Email Card */}
            <Card>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-gray-400" />
                    Account Email
                </h2>
                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        emailMutation.mutate(email)
                    }}
                    className="flex flex-col sm:flex-row items-start sm:items-end gap-3"
                >
                    <div className="flex-1 w-full">
                        <Input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            helperText="Required for receiving email notifications. Leave empty to remove."
                        />
                    </div>
                    <Button type="submit" isLoading={emailMutation.isPending} className="shrink-0 w-full sm:w-auto">
                        <Save className="w-4 h-4 mr-2" />
                        Save Email
                    </Button>
                </form>
            </Card>

            {/* Notifications Card */}
            <Card>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary-500" />
                    Email Notifications
                </h2>

                <div className="space-y-6">
                    {/* Toggle 1 */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                New Challenge Created
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                Get an email when a new challenge is created.
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={notifyCreated}
                                onChange={(e) => setNotifyCreated(e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                        </label>
                    </div>

                    {/* Toggle 2 */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                Challenge Closed
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                Get an email summarizing the results when a challenge you are in closes.
                            </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={notifyClosed}
                                onChange={(e) => setNotifyClosed(e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                        </label>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-end">
                    <Button onClick={() => notificationMutation.mutate()} isLoading={notificationMutation.isPending}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Preferences
                    </Button>
                </div>
            </Card>
        </div>
    )
}