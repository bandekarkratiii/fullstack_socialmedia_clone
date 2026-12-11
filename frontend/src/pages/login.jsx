
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()

    if (!email || !password) {
      alert('Please enter email and password')
      return
    }

    alert('Welcome to Instagram Clone!')
    navigate('/home')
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

          <button type="submit">Log in</button>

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
