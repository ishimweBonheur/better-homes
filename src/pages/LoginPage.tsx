import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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

  const inputClass =
    'w-full bg-surface-input border border-border-light rounded-md px-4 py-3 text-sm font-lato text-text-primary placeholder:text-text-muted focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300'

  return (
    <>
      <PageHero title="Sign In" subtitle="Access your account to manage saved listings and cart." dark={false} />

      <section className="py-16 md:py-24 bg-surface-light">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <form onSubmit={handleSubmit} className="bg-surface-white border border-border-light rounded-lg p-8 shadow-md space-y-4">
            {error && (
              <p className="text-red-500 text-sm font-lato bg-red-50 border border-red-200 rounded-md px-4 py-3">
                {error}
              </p>
            )}
            <div>
              <label htmlFor="login-email" className="block text-sm font-lato text-text-secondary mb-1.5">Email</label>
              <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClass} />
            </div>
            <div>
              <label htmlFor="login-password" className="block text-sm font-lato text-text-secondary mb-1.5">Password</label>
              <input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className={inputClass} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-sm tracking-widest py-3.5 rounded-full transition-all duration-300 disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-text-secondary text-sm font-lato mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-orange-accent hover:underline font-bold">
              Create one
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
