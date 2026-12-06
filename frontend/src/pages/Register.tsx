import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterFormData } from '@/utils/validators'
import { Button } from '@/components/shared/Button'
import { Input } from '@/components/shared/Input'
import { Card } from '@/components/shared/Card'
import { useAuth } from '@/services/auth'

export function Register() {
  const navigate = useNavigate()
  const registerUser = useAuth()

  const [isLoading, setIsLoading] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsLoading(true)
      setFormError(null)

      // Backend requires null or a valid string, but NEVER an empty string
      const trimmedEmail = data.emailAddress?.trim()
      const finalEmail = trimmedEmail ? trimmedEmail : undefined

      await registerUser.register(data.username, data.password, finalEmail)
      navigate('/')
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Registration failed.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <Card className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-primary-600 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Create Account</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Join the racing challenge community</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {formError && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {formError}
                </p>
            )}

            <Input
                label="Username"
                type="text"
                placeholder="Choose a username"
                {...register('username')}
                error={errors.username?.message}
            />

            <Input
                label="Password"
                type="password"
                placeholder="Choose a password"
                {...register('password')}
                error={errors.password?.message}
            />

            <Input
                label="Email Address (Optional)"
                type="email"
                placeholder="you@example.com"
                {...register('emailAddress')}
                error={errors.emailAddress?.message}
                helperText="Used for challenge notifications."
            />

            <Button type="submit" className="w-full mt-2" isLoading={isLoading}>
              Register
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        </Card>
      </div>
  )
}