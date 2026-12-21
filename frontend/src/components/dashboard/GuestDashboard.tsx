import { Link } from 'react-router-dom'
import { Flag, Car, MapPin, LogIn } from 'lucide-react'

export function GuestDashboard() {
    return (
        <div className="max-w-4xl mx-auto mt-12 text-center">
            <div className="w-20 h-20 mx-auto bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Flag className="w-10 h-10 text-primary-600 dark:text-primary-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                Welcome to Racing Challenges
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                Browse challenges, compare cars, explore tracks, and see the leaderboards.
                Log in or register to join a challenge and submit your lap times.
            </p>

            <div className="flex justify-center gap-4 mb-12">
                <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
                >
                    <LogIn className="w-5 h-5" />
                    Login
                </Link>
                <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 text-gray-900 dark:text-gray-100 font-medium rounded-lg transition-colors"
                >
                    Register
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <Link to="/challenges" className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow group">
                    <Flag className="w-8 h-8 text-primary-500 mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Challenges</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">See active and past challenges.</p>
                </Link>
                <Link to="/cars" className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow group">
                    <Car className="w-8 h-8 text-primary-500 mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Cars</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Browse the available car list.</p>
                </Link>
                <Link to="/tracks" className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow group">
                    <MapPin className="w-8 h-8 text-primary-500 mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Tracks</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Explore the tracks available.</p>
                </Link>
            </div>
        </div>
    )
}