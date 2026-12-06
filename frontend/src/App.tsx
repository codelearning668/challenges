import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { MainLayout } from '@/components/layout/MainLayout'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { CarList } from './pages/Cars/CarList'
import { CarForm } from './pages/Cars/CarForm'
import { TrackList } from './pages/Tracks/TrackList'
import { TrackForm } from './pages/Tracks/TrackForm'
import { ChallengeList } from './pages/Challenges/ChallengeList'
import { ChallengeDetail } from './pages/Challenges/ChallengeDetail'
import { ChallengeForm } from './pages/Challenges/ChallengeForm'
import { RegistrationForm } from './pages/Challenges/RegistrationForm'
import { LapTimeUpdate } from './pages/Challenges/LapTimeUpdate'
import { UserManagement } from './pages/Users/UserManagement'
import { Profile } from './pages/Profile/Profile'
import { Settings } from './pages/Settings/Settings'

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/" element={<MainLayout />}>
                <Route index element={<Dashboard />} />

                <Route path="cars" element={<CarList />} />
                <Route path="tracks" element={<TrackList />} />
                <Route path="challenges" element={<ChallengeList />} />
                <Route path="challenges/:id" element={<ChallengeDetail />} />

                {/* Profile Routes */}
                <Route
                    path="profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="profile/:username"
                    element={<Profile />}
                />

                <Route
                    path="settings"
                    element={
                        <ProtectedRoute>
                            <Settings />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="cars/new"
                    element={
                        <ProtectedRoute requiredRoles={['ADMIN']}>
                            <CarForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="tracks/new"
                    element={
                        <ProtectedRoute requiredRoles={['ADMIN']}>
                            <TrackForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="challenges/new"
                    element={
                        <ProtectedRoute requiredRoles={['ADMIN', 'PARTICIPANT']}>
                            <ChallengeForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="challenges/:id/register"
                    element={
                        <ProtectedRoute requiredRoles={['PARTICIPANT']}>
                            <RegistrationForm />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="challenges/:id/lap-time"
                    element={
                        <ProtectedRoute>
                            <LapTimeUpdate />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="users"
                    element={
                        <ProtectedRoute requiredRoles={['ADMIN']}>
                            <UserManagement />
                        </ProtectedRoute>
                    }
                />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}