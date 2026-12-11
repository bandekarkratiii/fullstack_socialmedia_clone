
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../PostsContext'
import '../home.css'

function Home() {
  const navigate = useNavigate()

  const {
    posts,
    setPosts,
    savedPosts,
    toggleSave,
    users
  } = usePosts()

  // FIND USER BY USERNAME
  const getUser = (username) =>
    users.find((user) => user.username === username)

  // DISPLAY USER PROFILE PICTURE
  const getAvatar = (username) => {
    const user = getUser(username)

    if (!user) return '👤'

    const avatar = user.avatar

    if (
      typeof avatar === 'string' &&
      (avatar.startsWith('data:image') ||
        avatar.startsWith('http'))
    ) {
      return (
        <img
          src={avatar}
          alt={username}
          className="feed-avatar-image"
        />
      )
    }

    return avatar || '👤'
  }

  // STATES
  const [likedPosts, setLikedPosts] = useState([])
  const [showCreate, setShowCreate] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [caption, setCaption] = useState('')
  const [commentInputs, setCommentInputs] = useState({})
  const [followingUsers, setFollowingUsers] = useState([])

  // SUGGESTED USERS
  const suggestedUsers = [
    ['beautiful_girl', 'Suggested for you'],
    ['developer_world', 'Followed by friends'],
    ['travel_lover', 'Suggested for you']
  ]

  // FIND MY ACCOUNT
  const myAccount = users.find((user) => user.id === 1)

  // FOLLOW AND UNFOLLOW
  const toggleFollow = (username) => {
    setFollowingUsers((previous) =>
      previous.includes(username)
        ? previous.filter((user) => user !== username)
        : [...previous, username]
    )
  }

  // OPEN CREATE POST
  const openCreate = () => {
    setShowCreate(true)
  }

  // CLOSE CREATE POST
  const closeCreate = () => {
    setShowCreate(false)
    setImageUrl('')
    setCaption('')
  }

  // LIKE AND UNLIKE
  const toggleLike = (id) => {
    setLikedPosts((previous) =>
      previous.includes(id)
        ? previous.filter((postId) => postId !== id)
        : [...previous, id]
    )
  }

  // UPDATE COMMENT INPUT
  const handleCommentChange = (postId, value) => {
    setCommentInputs((previous) => ({
      ...previous,
      [postId]: value
    }))
  }

  // ADD COMMENT
  const addComment = (e, postId) => {
    e.preventDefault()

    const commentText = commentInputs[postId]?.trim()

    if (!commentText) return

    setPosts((previous) =>
      previous.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...(post.comments || []),
                {
                  id: Date.now(),
                  username: myAccount?.username || 'my_account',
                  text: commentText
                }
              ]
            }
          : post
      )
    )

    setCommentInputs((previous) => ({
      ...previous,
      [postId]: ''
    }))
  }

  // CREATE NEW POST
  const createPost = (e) => {
    e.preventDefault()

    if (!imageUrl.trim() || !caption.trim()) {
      alert('Please enter an image URL and caption.')
      return
    }

    const newPost = {
      id: Date.now(),
      username: myAccount?.username || 'my_account',
      location: 'India',
      image: imageUrl.trim(),
      caption: caption.trim(),
      likes: 0,
      comments: []
    }

    setPosts((previous) => [newPost, ...previous])

    setShowCreate(false)
    setImageUrl('')
    setCaption('')

    alert('Your post has been published!')
  }

  return (
    <div className="instagram-home">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <h1 className="sidebar-logo">Instagram</h1>

        <nav className="sidebar-nav">

          <div
            className="nav-item active"
            onClick={() => navigate('/home')}
          >
            🏠 Home
          </div>

          <button
            type="button"
            className="nav-item"
            onClick={() => navigate('/search')}
          >
            🔍 Search
          </button>

          <div className="nav-item">🧭 Explore</div>
          <div className="nav-item">🎬 Reels</div>
          <div className="nav-item">💬 Messages</div>
          <div className="nav-item">❤️ Notifications</div>

          <button
            type="button"
            className="nav-item"
            onClick={() => navigate('/saved')}
          >
            🔖 Saved
          </button>

          <button
            type="button"
            className="create-trigger"
            onClick={openCreate}
          >
            <span>➕</span>
            <span>Create</span>
          </button>

          <button
            type="button"
            className="nav-item"
            onClick={() => navigate('/profile')}
          >
            <span className="sidebar-profile-avatar">
              {getAvatar(myAccount?.username)}
            </span>
            Profile
          </button>

        </nav>

        <button
          type="button"
          className="nav-item logout"
          onClick={() => navigate('/')}
        >
          🚪 Log out
        </button>

      </aside>

      {/* CREATE POST POPUP */}
      {showCreate && (
        <div
          className="create-overlay"
          onClick={closeCreate}
        >

          <div
            className="create-box"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="create-header">
              <h2>Create New Post</h2>

              <button
                type="button"
                className="modal-close"
                onClick={closeCreate}
              >
                ×
              </button>
            </div>

            <form onSubmit={createPost}>

              <input
                type="url"
                placeholder="Paste your image URL here"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
              />

              <textarea
                placeholder="Write a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                required
              />

              <button
                type="submit"
                className="share-button"
              >
                Share Post
              </button>

            </form>

            <button
              type="button"
              className="cancel-button"
              onClick={closeCreate}
            >
              Cancel
            </button>

          </div>
        </div>
      )}

      {/* MAIN FEED */}
      <main className="main-feed">

        {/* STORIES */}
        <section className="stories">

          {[
            [myAccount?.username || 'my_account', 'Your story'],
            ['beautiful_girl', 'beautiful_girl'],
            ['developer_world', 'developer_world'],
            ['travel_lover', 'travel_lover'],
            ['nature_love', 'nature_love']
          ].map(([username, name]) => (

            <div
              className="story"
              key={username}
              onClick={() =>
                navigate(
                  `/profile?username=${encodeURIComponent(username)}`
                )
              }
            >
              <div className="story-circle">
                {getAvatar(username)}
              </div>

              <span>{name}</span>

            </div>

          ))}

        </section>

        {/* POSTS */}
        <section className="posts">

          {posts.map((post) => (

            <article className="post-card" key={post.id}>

              <div className="post-header">

                <div
                  className="post-avatar"
                  onClick={() =>
                    navigate(
                      `/profile?username=${encodeURIComponent(post.username)}`
                    )
                  }
                >
                  {getAvatar(post.username)}
                </div>

                <div className="post-user">

                  <strong
                    onClick={() =>
                      navigate(
                        `/profile?username=${encodeURIComponent(post.username)}`
                      )
                    }
                  >
                    {post.username}
                  </strong>

                  <span>{post.location}</span>

                </div>

                <span className="more">•••</span>

              </div>

              <img
                className="post-image"
                src={post.image}
                alt={post.caption}
              />

              {/* POST ACTIONS */}
              <div className="post-actions">

                <button
                  type="button"
                  onClick={() => toggleLike(post.id)}
                >
                  {likedPosts.includes(post.id) ? '❤️' : '🤍'}
                </button>

                <button type="button">💬</button>
                <button type="button">📤</button>

                <button
                  type="button"
                  className="save-button"
                  onClick={() => toggleSave(post.id)}
                  aria-pressed={savedPosts.includes(post.id)}
                >
                  {savedPosts.includes(post.id) ? '🔖 Saved' : '🔖 Save'}
                </button>

              </div>

              {/* POST DETAILS */}
              <div className="post-details">

                <strong>
                  {(
                    post.likes +
                    (likedPosts.includes(post.id) ? 1 : 0)
                  ).toLocaleString()} likes
                </strong>

                <p>
                  <strong>{post.username}</strong> {post.caption}
                </p>

                {/* COMMENTS */}
                <div className="comments-section">

                  {(post.comments || []).map((comment) => (

                    <p
                      className="comment-item"
                      key={comment.id}
                    >
                      <strong>{comment.username}</strong>{' '}
                      {comment.text}
                    </p>

                  ))}

                  <form
                    className="comment-form"
                    onSubmit={(e) => addComment(e, post.id)}
                  >

                    <input
                      type="text"
                      placeholder="Add a comment..."
                      value={commentInputs[post.id] || ''}
                      onChange={(e) =>
                        handleCommentChange(post.id, e.target.value)
                      }
                    />

                    <button type="submit">
                      Post
                    </button>

                  </form>

                </div>

                <p className="time">2 HOURS AGO</p>

              </div>

            </article>

          ))}

        </section>

      </main>

      {/* SUGGESTIONS */}
      <aside className="suggestions">

        <h3>Suggested for you</h3>

        {suggestedUsers.map(([username, description]) => (

          <div className="suggestion-user" key={username}>

            <span className="suggestion-avatar">
              {getAvatar(username)}
            </span>

            <div>
              <strong>{username}</strong>
              <small>{description}</small>
            </div>

            <button
              type="button"
              onClick={() => toggleFollow(username)}
              style={{
                color: followingUsers.includes(username)
                  ? '#262626'
                  : '#0095f6',
                fontWeight: '600',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {followingUsers.includes(username)
                ? 'Following'
                : 'Follow'}
            </button>

          </div>

        ))}

      </aside>

    </div>
  )
}

export default Home
