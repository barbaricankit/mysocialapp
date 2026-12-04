const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const MongooseConnection = async () => {
  const URI = process.env.MONGO_URI

  if (!URI) {
    const message = 'MONGO_URI is not set'
    console.error({ success: false, message })
    throw new Error(message)
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  try {
    await mongoose.connect(URI)
    console.log({ success: true, message: 'Successfully connected to DB' })
    return mongoose.connection
  } catch (error) {
    console.error({
      success: false,
      message: 'Not connected to DB',
      errorMessage: error.message,
    })
    throw error
  }
}

module.exports = MongooseConnection
