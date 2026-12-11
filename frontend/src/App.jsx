
import { Routes, Route } from 'react-router-dom'

import Login from './pages/login'
import Signup from './pages/signup'
import Home from './pages/home'
import Profile from './pages/profile'
import Saved from './pages/saved'
import Search from './pages/search'

import { PostsProvider } from './PostsContext'

function App() {
  return (
    <PostsProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </PostsProvider>
  )
}

export default App
