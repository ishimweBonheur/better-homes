import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff, CheckCircle, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import AnimateOnScroll from '../components/ui/AnimateOnScroll'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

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

  const inputClass = `
    w-full min-w-0 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 sm:py-3.5 pl-10 
    text-base sm:text-sm font-lato text-dark-navy placeholder:text-gray-400 
    focus:outline-none focus:border-orange-accent focus:ring-2 focus:ring-orange-accent/20 
    transition-all duration-300
  `

  return (
    <section className="min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)] flex items-center py-8 sm:py-12 md:py-16 bg-[#f0f2f5] relative overflow-x-hidden">
      <div className="hidden sm:block absolute top-10 right-10 md:top-20 md:right-20 w-40 md:w-64 h-40 md:h-64 bg-orange-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="hidden sm:block absolute bottom-10 left-10 md:bottom-20 md:left-20 w-56 md:w-96 h-56 md:h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg sm:max-w-xl md:max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
          <div className="bg-dark-navy p-5 sm:p-6 md:p-8 text-center">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-orange-accent flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="font-oswald font-bold text-lg sm:text-xl text-white uppercase tracking-wider">
                Batir <span className="text-orange-accent">Excellence</span>
              </span>
            </div>
            <h2 className="font-oswald font-bold text-xl sm:text-2xl md:text-3xl text-white uppercase tracking-wide">
              Create Your Account
            </h2>
            <p className="text-text-inverse-muted text-xs sm:text-sm font-lato mt-1 px-2">
              Join our community and start your construction journey today.
            </p>
          </div>

          <div className="p-5 sm:p-6 md:p-8 lg:p-10">
              <div className="max-w-md mx-auto">
                <AnimateOnScroll variant="fade-up">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-3">
                        <span className="text-red-500 text-sm">⚠️</span>
                        <p className="text-red-600 text-sm font-lato">{error}</p>
                      </div>
                    )}

                    {/* Name Field */}
                    <div>
                      <label htmlFor="reg-name" className="block text-sm font-oswald font-semibold text-dark-navy uppercase tracking-wide mb-1.5">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          id="reg-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          className={inputClass}
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="reg-email" className="block text-sm font-oswald font-semibold text-dark-navy uppercase tracking-wide mb-1.5">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          id="reg-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className={inputClass}
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div>
                      <label htmlFor="reg-password" className="block text-sm font-oswald font-semibold text-dark-navy uppercase tracking-wide mb-1.5">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          id="reg-password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          minLength={6}
                          className={inputClass}
                          placeholder="Min. 6 characters"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 font-lato mt-1.5">
                        Must be at least 6 characters long.
                      </p>
                    </div>

                    {/* BUTTON - FIXED TO ORANGE */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-orange-accent hover:bg-orange-accent-hover text-white font-oswald font-bold uppercase text-sm tracking-widest py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02] disabled:opacity-60 flex items-center justify-center gap-2 group"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Creating account...
                        </span>
                      ) : (
                        <>
                          Create Account
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                </AnimateOnScroll>

                <div className="mt-6 text-center">
                  <p className="text-text-secondary text-sm font-lato">
                    Already have an account?{' '}
                    <Link to="/login" className="text-orange-accent hover:text-orange-accent-hover font-bold transition-colors">
                      Sign in
                    </Link>
                  </p>
                </div>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-xs font-lato text-gray-400">
                    <span className="bg-white px-3">Secure registration</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}