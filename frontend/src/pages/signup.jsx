
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'

const API_URL = import.meta.env.VITE_API_URL

function Signup() {
  const navigate = useNavigate()

  const [fullname, setFullname] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()

    if (!fullname || !username || !email || !password) {
      alert('Please fill all the fields')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username,
            name: fullname,
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || 'Registration failed')
        return
      }

      alert('Account created successfully!')

      navigate('/')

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

        <p className="signup-heading">
          Sign up to see photos and videos from your friends.
        </p>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="Full Name"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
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
            {loading ? 'Creating account...' : 'Sign up'}
          </button>

        </form>

        <p className="terms">
          By signing up, you agree to our Terms and Privacy Policy.
        </p>

      </div>

      <div className="signup-box">
        Already have an account?{' '}
        <Link to="/">Log in</Link>
      </div>

    </div>
  )
}

export default Signup
