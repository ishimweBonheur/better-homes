import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import AnimateOnScroll from '../components/ui/AnimateOnScroll'
import Logo from '../components/ui/Logo'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(email, password)
    setLoading(false)
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error ?? 'Login failed.')
    }
  }

  return (
    <section className="auth-page">
      <div className="hidden sm:block absolute top-10 right-10 md:top-20 md:right-20 w-40 md:w-64 h-40 md:h-64 deco-blur-accent" />
      <div className="hidden sm:block absolute bottom-10 left-10 md:bottom-20 md:left-20 w-56 md:w-96 h-56 md:h-96 deco-blur-blue" />

      <div className="w-full max-w-lg sm:max-w-xl md:max-w-4xl mx-auto px-4 sm:px-6">
        <div className="auth-card">
          <div className="auth-header">
            <div className="flex justify-center mb-3">
              <Logo size="xxl" />
            </div>
            <h2 className="text-page-title text-text-inverse">Welcome Back</h2>
            <p className="text-section-subtitle-muted text-text-inverse-muted mt-1 px-2">
              Sign in to your account and continue your construction journey.
            </p>
          </div>

          <div className="p-5 sm:p-6 md:p-8 lg:p-10">
            <div className="max-w-md mx-auto">
              <AnimateOnScroll variant="fade-up">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="form-error">
                      <span className="text-error text-sm">⚠️</span>
                      <p className="form-error-text">{error}</p>
                    </div>
                  )}

                  <div>
                    <label htmlFor="login-email" className="text-label block mb-1.5">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="field-input-leading-icon" />
                      <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="field-input-icon"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="login-password" className="text-label block mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="field-input-leading-icon" />
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="field-input-icon"
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="field-input-btn"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Link to="/forgot-password" className="text-section-subtitle btn-link">
                      Forgot password?
                    </Link>
                  </div>

                  <button type="submit" disabled={loading} className="btn-primary-block group">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-text-inverse border-t-transparent rounded-full animate-spin" />
                        Signing in...
                      </span>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </AnimateOnScroll>

              <div className="mt-6 text-center">
                <p className="text-section-subtitle">
                  Don&apos;t have an account?{' '}
                  <Link to="/register" className="btn-link-bold">
                    Create one
                  </Link>
                </p>
              </div>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="form-divider" />
                </div>
                <div className="form-divider-label">
                  <span className="form-divider-chip">Secure login</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
