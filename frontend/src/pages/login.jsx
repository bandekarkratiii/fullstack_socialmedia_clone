
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'

const API_URL = import.meta.env.VITE_API_URL

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      alert('Please enter email/username and password')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        `${API_URL}/api/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || 'Login failed')
        return
      }

      // SAVE JWT TOKEN
      localStorage.setItem('token', data.token)

      // SAVE LOGGED-IN USER
      localStorage.setItem('user', JSON.stringify(data.user))

      alert('Welcome to Instagram Clone!')

      navigate('/home')

    } catch (error) {
      alert('Cannot connect to server. Please try again.')
      console.error(error)

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">

      <div className="login-box">

        <h1 className="logo">Instagram</h1>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Phone number, username or email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>

        </form>

        <p className="forgot">Forgot password?</p>

        <div className="signup">
          Don't have an account?{' '}
          <Link to="/signup">Sign up</Link>
        </div>

      </div>

      <p className="footer">© 2026 Instagram Clone</p>

    </div>
  )
}

export default Login
