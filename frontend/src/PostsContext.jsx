
import { createContext, useContext, useState, useEffect } from 'react'

const PostsContext = createContext()

const API_URL = import.meta.env.VITE_API_URL

const initialUsers = [
  {
    id: 1,
    username: 'my_account',
    name: 'My Account',
    avatar: '👤',
    bio: 'Welcome to my Instagram! ❤️',
    followers: 250,
    following: 180
  },
  {
    id: 2,
    username: 'beautiful_girl',
    name: 'Beautiful Girl',
    avatar: '👩',
    bio: 'Beauty is in simplicity 🌸',
    followers: 560,
    following: 210
  },
  {
    id: 3,
    username: 'developer_world',
    name: 'Developer World',
    avatar: '👨‍💻',
    bio: 'Coding my dreams 💻 | Tech lover',
    followers: 1200,
    following: 300
  },
  {
    id: 4,
    username: 'travel_lover',
    name: 'Travel Lover',
    avatar: '🌍',
    bio: 'Exploring the world ✈️',
    followers: 850,
    following: 120
  },
  {
    id: 5,
    username: 'nature_love',
    name: 'Nature Lover',
    avatar: '🌿',
    bio: 'Finding peace in nature 🌱',
    followers: 430,
    following: 90
  },
  {
    id: 6,
    username: 'food_lovers',
    name: 'Food Lovers',
    avatar: '🍕',
    bio: 'Food is my love language ❤️',
    followers: 720,
    following: 150
  }
]

const initialPosts = [
  {
    id: 1,
    username: 'nature_love',
    location: 'Nature World',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700',
    caption: 'Nature is the art of God. 🌿',
    likes: 1250,
    comments: []
  },
  {
    id: 2,
    username: 'travel_lover',
    location: 'Beautiful Mountains',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700',
    caption: 'Explore the world! ✨',
    likes: 980,
    comments: []
  },
  {
    id: 3,
    username: 'food_lovers',
    location: 'Food Paradise',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700',
    caption: 'Good food makes everything better! ❤️',
    likes: 750,
    comments: []
  },
  {
    id: 4,
    username: 'beautiful_girl',
    location: 'Beauty Studio',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700',
    caption: 'A little confidence goes a long way! 🌸',
    likes: 640,
    comments: []
  },
  {
    id: 5,
    username: 'developer_world',
    location: 'Coding Desk',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700',
    caption: 'Turning coffee into code! 💻',
    likes: 890,
    comments: []
  }
]

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(initialPosts)
  const [savedPosts, setSavedPosts] = useState([])
  const [users, setUsers] = useState(initialUsers)
  const [followingUsers, setFollowingUsers] = useState([])

  // FETCH POSTS FROM MONGODB
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/posts`
        )

        if (!response.ok) {
          throw new Error('Could not fetch posts')
        }

        const data = await response.json()

        if (data.length > 0) {
          const formattedPosts = data.map((post) => ({
            id: post._id,
            username: post.user?.username || 'unknown_user',
            location: '',
            image: post.image,
            caption: post.caption,
            likes: post.likes.length,
            comments: post.comments.map((comment) => ({
              id: comment._id,
              username: comment.user?.username || 'user',
              text: comment.text
            }))
          }))

          setPosts(formattedPosts)
          console.log('Posts fetched from MongoDB:', formattedPosts)
        }
      } catch (error) {
        console.error('Post fetching error:', error.message)
      }
    }

    if (API_URL) {
      fetchPosts()
    }
  }, [])

  // FOLLOW AND UNFOLLOW
  const toggleFollow = (username) => {
    setFollowingUsers((previous) => {
      const isFollowing = previous.includes(username)

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.username === username
            ? {
                ...user,
                followers: user.followers + (isFollowing ? -1 : 1)
              }
            : user
        )
      )

      return isFollowing
        ? previous.filter((user) => user !== username)
        : [...previous, username]
    })
  }

  // SAVE AND UNSAVE POSTS
  const toggleSave = (id) => {
    setSavedPosts((previous) =>
      previous.includes(id)
        ? previous.filter((postId) => postId !== id)
        : [...previous, id]
    )
  }

  // UPDATE PROFILE
  const updateProfile = (updatedData) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === 1
          ? { ...user, ...updatedData }
          : user
      )
    )
  }

  // UPDATE PROFILE PICTURE
  const updateProfilePicture = (image) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === 1
          ? { ...user, avatar: image }
          : user
      )
    )
  }

  return (
    <PostsContext.Provider
      value={{
        posts,
        setPosts,
        savedPosts,
        toggleSave,
        users,
        setUsers,
        followingUsers,
        toggleFollow,
        updateProfile,
        updateProfilePicture
      }}
    >
      {children}
    </PostsContext.Provider>
  )
}

export function usePosts() {
  return useContext(PostsContext)
}
