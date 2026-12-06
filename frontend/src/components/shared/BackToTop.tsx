import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/components/shared/Card'

export function BackToTop() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        // Find our custom scrolling container
        const scrollContainer = document.getElementById('main-scroll-container')
        if (!scrollContainer) return

        const toggleVisibility = () => {
            // Check the scroll position of the container, not the window
            if (scrollContainer.scrollTop > 300) {
                setIsVisible(true)
            } else {
                setIsVisible(false)
            }
        }

        // Attach listener to the specific container
        scrollContainer.addEventListener('scroll', toggleVisibility)
        return () => scrollContainer.removeEventListener('scroll', toggleVisibility)
    }, [])

    const scrollToTop = () => {
        const scrollContainer = document.getElementById('main-scroll-container')
        if (scrollContainer) {
            scrollContainer.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    return (
        <button
            onClick={scrollToTop}
            className={cn(
                "fixed bottom-6 right-6 z-50 p-3 rounded-full bg-primary-600 text-white shadow-lg transition-all duration-300 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
            )}
            aria-label="Back to top"
        >
            <ArrowUp className="w-5 h-5" />
        </button>
    )
}