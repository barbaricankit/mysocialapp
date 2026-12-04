require('dotenv').config()

const express = require('express')
const cors = require('cors')
const app = express()
app.use(express.json())

const corsOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(',')
      .map((origin) => origin.trim())
      .filter(Boolean)
  : ['https://crictweet.netlify.app']

app.use(
  cors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)

const MongooseConnection = require('./mongoose.db')

const ensureDatabase = async (req, res, next) => {
  try {
    await MongooseConnection()
    next()
  } catch {
    res.status(503).json({ success: false, message: 'Database unavailable' })
  }
}

app.use(ensureDatabase)

const PORT = process.env.PORT || 8080
const userRouter = require('./routes/user.route')
const postRouter = require('./routes/post.route')
const feedRouter = require('./routes/feed.route')
const followedUserRouter = require('./routes/following.route')
const followerUserRouter = require('./routes/followers.route')
const notificationRouter = require('./routes/notification.route')
const likedTweetRouter = require('./routes/liked.route')
const followRouter = require('./routes/follow.route')
const profileRouter = require('./routes/profile.route')
const commentRouter = require('./routes/comment.route')
const bookmarkRouter = require('./routes/bookmarks.route')
const { verifyToken } = require('./middleware/auth')

app.use('/user', userRouter)
app.use('/posts', verifyToken, postRouter)
app.use('/feeds', verifyToken, feedRouter)
app.use('/follow', verifyToken, followRouter)
app.use('/following', verifyToken, followedUserRouter)
app.use('/follower', verifyToken, followerUserRouter)
app.use('/comment', verifyToken, commentRouter)
app.use('/notification', verifyToken, notificationRouter)
app.use('/liked', verifyToken, likedTweetRouter)
app.use('/bookmarks', verifyToken, bookmarkRouter)
app.use('/profile', verifyToken, profileRouter)

app.get('/', async (req, res) => {
  res.json({ success: true, message: 'Social Media Server' })
})

app.get('/api/health', (req, res) => {
  const dbReady = require('mongoose').connection.readyState === 1
  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? 'OK' : 'DEGRADED',
    message: 'Backend API',
    database: dbReady ? 'connected' : 'disconnected',
  })
})

app.use((err, req, res, next) => {
  console.error(err)
  const status = err.status || err.statusCode || 500
  const message =
    status === 500 ? 'Internal server error' : err.message || 'Request failed'
  res.status(status).json({ success: false, message })
})

const startServer = async () => {
  try {
    await MongooseConnection()
  } catch (error) {
    console.error('Database connection failed at startup:', error.message)
    if (!process.env.VERCEL) {
      process.exit(1)
    }
  }

  if (!process.env.VERCEL) {
    app.listen(PORT, () => {
      console.log('Server started at PORT', PORT)
    })
  }
}

startServer()

module.exports = app
