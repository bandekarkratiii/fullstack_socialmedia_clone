
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Home.css'
import '../Search.css'

function Search() {
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')

  // SAMPLE USERS
  const users = [
    {
      id: 1,
      username: 'beautiful_girl',
      name: 'Beautiful Girl',
      avatar: '👩'
    },
    {
      id: 2,
      username: 'developer_world',
      name: 'Developer World',
      avatar: '👨‍💻'
    },
    {
      id: 3,
      username: 'travel_lover',
      name: 'Travel Lover',
      avatar: '🌍'
    },
    {
      id: 4,
      username: 'nature_love',
      name: 'Nature Lover',
      avatar: '🌿'
    },
    {
      id: 5,
      username: 'food_lovers',
      name: 'Food Lovers',
      avatar: '🍕'
    }
  ]

  // FILTER USERS
  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(searchText.toLowerCase()) ||
    user.name.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <div className="search-page">

      <div className="search-container">

        <h2>Search</h2>

        {/* SEARCH INPUT */}
        <input
          type="text"
          className="search-input"
          placeholder="Search by username or name..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        {/* SEARCH RESULTS */}
        <div className="search-results">

          {searchText.trim() === '' ? (

            <p className="search-message">
              Search for people on Instagram.
            </p>

          ) : filteredUsers.length > 0 ? (

            filteredUsers.map((user) => (

              <div className="search-user" key={user.id}>

                <div className="search-avatar">
                  {user.avatar}
                </div>

                <div className="search-user-info">
                  <strong>{user.username}</strong>
                  <span>{user.name}</span>
                </div>

                {/* VIEW SELECTED USER PROFILE */}
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/profile?username=${encodeURIComponent(user.username)}`)
                  }
                >
                  View Profile
                </button>

              </div>

            ))

          ) : (

            <p className="search-message">
              No users found.
            </p>

          )}

        </div>

        <button
          type="button"
          className="back-home-button"
          onClick={() => navigate('/home')}
        >
          ← Back to Home
        </button>

      </div>

    </div>
  )
}

export default Search
