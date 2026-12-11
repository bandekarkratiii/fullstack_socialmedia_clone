
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../PostsContext'
import '../home.css'

function Saved() {
  const navigate = useNavigate()
  const { posts, savedPosts, toggleSave } = usePosts()

  const savedPostList = posts.filter((post) =>
    savedPosts.includes(post.id)
  )

  return (
    <div className="instagram-home">

      <aside className="sidebar">
        <h1 className="sidebar-logo">Instagram</h1>

        <nav className="sidebar-nav">
          <button className="nav-item" onClick={() => navigate('/home')}>
            🏠 Home
          </button>

          <button className="nav-item active">
            🔖 Saved
          </button>

          <button className="nav-item" onClick={() => navigate('/profile')}>
            👤 Profile
          </button>
        </nav>

        <button
          className="nav-item logout"
          onClick={() => navigate('/')}
        >
          🚪 Log out
        </button>
      </aside>

      <main className="saved-page">
        <h2>🔖 Saved Posts</h2>
        <p className="saved-count">
          {savedPostList.length} saved post(s)
        </p>

        {savedPostList.length === 0 ? (
          <div className="empty-saved">
            <div className="empty-bookmark">🔖</div>
            <h3>No saved posts yet</h3>
            <p>Posts you save will appear here.</p>
            <button onClick={() => navigate('/home')}>
              Explore Posts
            </button>
          </div>
        ) : (
          <div className="saved-grid">
            {savedPostList.map((post) => (
              <article className="saved-card" key={post.id}>
                <img src={post.image} alt={post.caption} />

                <div className="saved-card-details">
                  <strong>{post.username}</strong>
                  <p>{post.caption}</p>

                  <button
                    type="button"
                    onClick={() => toggleSave(post.id)}
                  >
                    🔖 Remove from Saved
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Saved
