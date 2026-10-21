import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { supabase } from './supabase'
import './Auth.css'

export default function Auth() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isLogin, setIsLogin] = useState(
  location.pathname !== '/signup'
)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  

async function handleSubmit(e) {
  e.preventDefault()
  setError('')
  setMessage('')

  if (!email.trim() || !password) {
    setError('Please enter your email and password.')
    return
  }

  if (password.length < 6) {
    setError('Password must be at least 6 characters.')
    return
  }

  setLoading(true)

  try {
    const session = {
      name: name.trim() || 'Business Owner',
      email: email.trim(),
    }

    localStorage.setItem(
      'vyaparvision_demo_session',
      JSON.stringify(session)
    )

    navigate('/dashboard', { replace: true })
  } catch (err) {
    setError('Unable to log in. Please try again.')
  } finally {
    setLoading(false)
  }
}



  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">V</div>
          <h1>VyaparVision</h1>
          <p>Smart finance for growing businesses</p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={isLogin ? 'active' : ''}
            onClick={() => {
              setIsLogin(true)
              setMessage('')
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={!isLogin ? 'active' : ''}
            onClick={() => {
              setIsLogin(false)
              setMessage('')
            }}
          >
            Sign Up
          </button>
        </div>

        <h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>
        <p className="auth-subtitle">
          {isLogin
            ? 'Sign in to manage your business finances.'
            : 'Get started with your financial assistant.'}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Full name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              minLength={6}
              required
            />
          </label>

          {isLogin && (
            <button
              type="button"
              className="forgot-link"
              onClick={() => setMessage(
                'Password reset will be added in the next step.'
              )}
            >
              Forgot password?
            </button>
          )}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Login'
                : 'Create Account'}
          </button>
        </form>

        {message && (
          <p className="auth-message" role="status">
            {message}
          </p>
        )}

        <p className="auth-footer">
          Secure business finance management
        </p>
      </section>
    </main>
  )
}
