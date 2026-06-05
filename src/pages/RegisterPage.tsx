import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await register(name, email, password)
    setLoading(false)
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error ?? 'Registration failed.')
    }
  }

  const inputClass =
    'w-full bg-surface-input border border-border-light rounded-md px-4 py-3 text-sm font-lato text-text-primary placeholder:text-text-muted focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 transition-all duration-300'

  return (
    <>
      <PageHero title="Create Account" subtitle="Register to save listings, manage your cart, and track inquiries." dark={false} />

      <section className="py-16 md:py-24 bg-surface-light">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <form onSubmit={handleSubmit} className="bg-surface-white border border-border-light rounded-lg p-8 shadow-md space-y-4">
            {error && (
              <p className="text-red-500 text-sm font-lato bg-red-50 border border-red-200 rounded-md px-4 py-3">
                {error}
              </p>
            )}
            <div>
              <label htmlFor="reg-name" className="block text-sm font-lato text-text-secondary mb-1.5">Full Name</label>
              <input id="reg-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className={inputClass} />
            </div>
            <div>
              <label htmlFor="reg-email" className="block text-sm font-lato text-text-secondary mb-1.5">Email</label>
              <input id="reg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClass} />
            </div>
            <div>
              <label htmlFor="reg-password" className="block text-sm font-lato text-text-secondary mb-1.5">Password</label>
              <input id="reg-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className={inputClass} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-accent hover:bg-orange-accent-hover text-text-inverse font-oswald font-bold uppercase text-sm tracking-widest py-3.5 rounded-full transition-all duration-300 disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-text-secondary text-sm font-lato mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-orange-accent hover:underline font-bold">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
