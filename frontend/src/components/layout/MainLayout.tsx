import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BackToTop } from '@/components/shared/BackToTop'

export function MainLayout() {
    return (
        <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900">
            <Header />
            {/* Added id="main-scroll-container" here */}
            <main id="main-scroll-container" className="flex-1 overflow-y-auto p-6 relative">
                <Outlet />
            </main>
            <BackToTop />
        </div>
    )
}