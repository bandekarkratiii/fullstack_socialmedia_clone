
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { usePosts } from '../PostsContext'
import '../profile.css'

function Profile() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const {
    users,
    posts,
    followingUsers,
    toggleFollow,
    updateProfile,
    updateProfilePicture
  } = usePosts()

  const myAccount = users.find((user) => user.id === 1)

  const selectedUsername =
    searchParams.get('username') || myAccount?.username

  const profileUser = users.find(
    (user) => user.username === selectedUsername
  )

  const userPosts = posts.filter(
    (post) => post.username === selectedUsername
  )

  const isOwnProfile = profileUser?.id === 1
  const isFollowing = followingUsers.includes(selectedUsername)

  // EDIT PROFILE STATES
  const [showEdit, setShowEdit] = useState(false)
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [bio, setBio] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState('')

  if (!profileUser) {
    return (
      <div className="profile-page">
        <h2>User not found</h2>
        <button onClick={() => navigate('/profile')}>
          Go to My Profile
        </button>
      </div>
    )
  }

  const openEditProfile = () => {
    setName(profileUser.name)
    setUsername(profileUser.username)
    setBio(profileUser.bio)
    setSelectedImage(null)

    setImagePreview(
      typeof profileUser.avatar === 'string' &&
      (profileUser.avatar.startsWith('data:image') ||
       profileUser.avatar.startsWith('http'))
        ? profileUser.avatar
        : ''
    )

    setShowEdit(true)
  }

  // SELECT PROFILE PICTURE
  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5 MB.')
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      setSelectedImage(reader.result)
      setImagePreview(reader.result)
    }

    reader.readAsDataURL(file)
  }

  // SAVE PROFILE
  const handleSave = (e) => {
    e.preventDefault()

    const cleanName = name.trim()
    const cleanUsername = username.trim().replace(/^@/, '')
    const cleanBio = bio.trim()

    if (!cleanName || !cleanUsername) {
      alert('Name and username are required!')
      return
    }

    if (!/^[a-zA-Z0-9._]+$/.test(cleanUsername)) {
      alert('Username can contain only letters, numbers, dots and underscores.')
      return
    }

    const usernameExists = users.some(
      (user) =>
        user.username.toLowerCase() === cleanUsername.toLowerCase() &&
        user.id !== 1
    )

    if (usernameExists) {
      alert('This username is already taken!')
      return
    }

    updateProfile({
      name: cleanName,
      username: cleanUsername,
      bio: cleanBio
    })

    if (selectedImage) {
      updateProfilePicture(selectedImage)
    }

    setShowEdit(false)

    navigate(`/profile?username=${encodeURIComponent(cleanUsername)}`)

    alert('Profile updated successfully!')
  }

  // DISPLAY PROFILE PICTURE
  const isImage =
    typeof profileUser.avatar === 'string' &&
    (profileUser.avatar.startsWith('data:image') ||
     profileUser.avatar.startsWith('http'))

  return (
    <div className="profile-page">

      {/* SIDEBAR */}
      <aside className="profile-sidebar">
        <h1>Instagram</h1>

        <button onClick={() => navigate('/home')}>🏠 Home</button>
        <button onClick={() => navigate('/search')}>🔍 Search</button>
        <button>🧭 Explore</button>
        <button>🎬 Reels</button>
        <button>💬 Messages</button>
        <button>❤️ Notifications</button>
        <button onClick={() => navigate('/home')}>➕ Create</button>
        <button onClick={() => navigate('/profile')}>👤 Profile</button>
      </aside>

      {/* PROFILE CONTENT */}
      <main className="profile-content">

        <section className="profile-header">

          <div className="profile-picture">
            {isImage ? (
              <img src={profileUser.avatar} alt="Profile" />
            ) : (
              profileUser.avatar
            )}
          </div>

          <div className="profile-info">

            <div className="profile-top">
              <h2>{profileUser.username}</h2>

              {isOwnProfile ? (
                <button
                  className="edit-profile"
                  onClick={openEditProfile}
                >
                  Edit Profile
                </button>
              ) : (
                <button
                  className="edit-profile"
                  onClick={() => toggleFollow(selectedUsername)}
                  style={{
                    backgroundColor: isFollowing ? '#efefef' : '#0095f6',
                    color: isFollowing ? '#262626' : 'white'
                  }}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              )}
            </div>

            <div className="profile-stats">
              <span><strong>{userPosts.length}</strong> posts</span>
              <span><strong>{profileUser.followers}</strong> followers</span>
              <span><strong>{profileUser.following}</strong> following</span>
            </div>

            <div className="profile-bio">
              <strong>{profileUser.name}</strong>
              <p>{profileUser.bio}</p>
            </div>

          </div>
        </section>

        <div className="profile-tabs">
          <span>▦ POSTS</span>
          <span>♡ SAVED</span>
          <span>▣ TAGGED</span>
        </div>

        <section className="profile-grid">
          {userPosts.length > 0 ? (
            userPosts.map((post) => (
              <div className="profile-post" key={post.id}>
                <img src={post.image} alt={post.caption} />
              </div>
            ))
          ) : (
            <p>No posts yet.</p>
          )}
        </section>

      </main>

      {/* EDIT PROFILE POPUP */}
      {showEdit && (
        <div
          className="edit-overlay"
          onClick={() => setShowEdit(false)}
        >
          <div
            className="edit-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="edit-modal-header">
              <button
                type="button"
                onClick={() => setShowEdit(false)}
              >
                ✕
              </button>

              <h3>Edit Profile</h3>

              <button type="submit" form="edit-form">
                Done
              </button>
            </div>

            {/* PROFILE IMAGE UPLOAD */}
            <div className="profile-upload-section">

              <div className="profile-upload-preview">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" />
                ) : (
                  <span>{profileUser.avatar}</span>
                )}
              </div>

              <label
                htmlFor="profile-image"
                className="upload-picture-button"
              >
                Change Profile Photo
              </label>

              <input
                id="profile-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />

            </div>

            <form id="edit-form" onSubmit={handleSave}>

              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />

              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />

              <label>Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write your bio"
                maxLength={150}
              />

              <p>{bio.length}/150 characters</p>

            </form>

          </div>
        </div>
      )}

    </div>
  )
}

export default Profile
