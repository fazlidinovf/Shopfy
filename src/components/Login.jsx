import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import image33 from "../assets/33.png"

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()

    if (!email.trim() || !password) {
      setError('Enter both your email address and password to continue.')
      return
    }

    localStorage.setItem('isAuth', 'true')

    const from = location.state?.from || '/products'

    navigate(from)
  }

  return (
    <div className="login-page">

      <div className="login-visual">

        <div className="login-brand">
          <Link to="/" className="login-logo">𝓢</Link>

          <Link to="/">
            Shopfy<span>Brand</span>
          </Link>
        </div>

        <div className="login-image">
          <img src={image33} alt="ShopfyBrand fashion" />
        </div>

        <div className="login-content">
          <h1>Style that feels like you.</h1>

          <p>
            Discover products made for your everyday style.
          </p>

          <div className="login-benefits">
            <div>🚚 Fast Shipping</div>
            <div>🛡️ Secure Payments</div>
            <div>✦ Premium Quality</div>
          </div>
        </div>

      </div>

      <div className="login-form-card">

        <div className="login-form-header">
          <span>WELCOME BACK</span>

          <h2>Sign in to your account</h2>

          <p>
            Continue your shopping journey with us.
          </p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label>Email</label>

            <div className="input-wrapper">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError('')
                }}
              />
            </div>
          </div>

          <div className="form-group">

            <div className="password-label">
              <label>Password</label>

              <Link to="/">
                Forgot password?
              </Link>
            </div>

            <div className="input-wrapper">
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError('')
                }}
              />
            </div>

          </div>

          {error && (
            <p className="form-error">
              {error}
            </p>
          )}

          <div className="remember-row">
            <input
              type="checkbox"
              id="remember"
            />

            <label htmlFor="remember">
              Remember me
            </label>
          </div>

          <button
            className="login-button"
            type="submit"
          >
            Sign in →
          </button>

          <div className="login-divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <div className="create-account">
            <p>Don't have an account?</p>

            <Link to="/">
              Create account
            </Link>
          </div>

        </form>

      </div>

    </div>
  )
}

export default Login